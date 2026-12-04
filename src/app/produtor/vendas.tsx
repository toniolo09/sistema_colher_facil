import { ChartNoAxesColumn } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Pedido } from '@/api/types';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { GlassView } from '@/components/GlassView';
import { GroupCard } from '@/components/GroupCard';
import { MoneyText } from '@/components/MoneyText';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { PedidoRow } from '@/features/pedidos/PedidoRow';
import { usePedidos } from '@/features/pedidos/api';
import { WeeklyChart } from '@/features/vendas/WeeklyChart';
import { periodos, resumirPeriodo, type Periodo } from '@/features/vendas/resumoDoPeriodo';
import { formatMoney } from '@/lib/money';
import { formatDateTime } from '@/lib/time';
import { colors, fonts, radius } from '@/theme';

export default function Vendas() {
  const pedidos = usePedidos();
  const [periodo, setPeriodo] = useState<Periodo>('30d');

  return (
    <Screen withTabBar onRefresh={() => pedidos.refetch()} refreshing={pedidos.isRefetching}>
      <Text variant="title" style={styles.title} accessibilityRole="header">
        Vendas
      </Text>
      <SegmentedControl options={periodos} value={periodo} onChange={setPeriodo} />

      {pedidos.isError ? (
        <ErrorState onRetry={() => pedidos.refetch()} />
      ) : !pedidos.data ? (
        <View style={styles.section}>
          <Skeleton width="60%" height={56} />
          <Skeleton height={96} radius={radius.card} />
          <Skeleton height={220} radius={radius.card} />
        </View>
      ) : (
        <Resumo pedidos={pedidos.data} periodo={periodo} />
      )}
    </Screen>
  );
}

function Resumo({ pedidos, periodo }: { pedidos: Pedido[]; periodo: Periodo }) {
  const resumo = resumirPeriodo(pedidos, periodo);
  const descricao = periodos.find((item) => item.value === periodo)?.descricao;

  return (
    <View style={styles.section}>
      <View>
        <Text variant="secondary">Total vendido · {descricao}</Text>
        <MoneyText value={resumo.total} size={52} />
      </View>

      <GlassView style={styles.stats}>
        <Stat valor={String(resumo.quantidade)} rotulo="Pedidos" />
        <View style={styles.statDivider} />
        <Stat valor={formatMoney(resumo.ticketMedio)} rotulo="Ticket médio" />
        <View style={styles.statDivider} />
        <Stat
          valor={resumo.maisVendido ? `${resumo.maisVendido.quantidade}×` : '—'}
          rotulo={resumo.maisVendido ? `${resumo.maisVendido.nome} · top 1` : 'Mais vendido'}
        />
      </GlassView>

      <WeeklyChart titulo={resumo.porDia ? 'Por dia' : 'Por semana'} barras={resumo.barras} />

      <Text variant="heading" style={styles.subtitle} accessibilityRole="header">
        Últimas vendas
      </Text>
      {resumo.ultimas.length === 0 ? (
        <EmptyState icon={ChartNoAxesColumn} message="Nenhuma venda nesse período." />
      ) : (
        <GroupCard>
          {resumo.ultimas.map((pedido) => (
            <PedidoRow key={pedido.id} pedido={pedido} quando={formatDateTime(pedido.created_at)} />
          ))}
        </GroupCard>
      )}
    </View>
  );
}

function Stat({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {valor}
      </Text>
      <Text variant="caption" numberOfLines={2} style={styles.statLabel}>
        {rotulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 8, marginBottom: 20 },
  section: { gap: 16, marginTop: 24 },
  stats: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18 },
  stat: { flex: 1, alignItems: 'center', gap: 2, paddingHorizontal: 6 },
  statValue: { fontFamily: fonts.serif, fontSize: 24, lineHeight: 30, color: colors.ink },
  statLabel: { textAlign: 'center' },
  statDivider: { width: 1, alignSelf: 'stretch', backgroundColor: colors.line },
  subtitle: { marginTop: 8 },
});
