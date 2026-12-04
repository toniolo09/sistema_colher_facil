import { useRouter } from 'expo-router';
import { ChevronRight, NotepadText, Plus } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { GlassView } from '@/components/GlassView';
import { GroupCard } from '@/components/GroupCard';
import { LinkButton } from '@/components/LinkButton';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { useUsuario } from '@/features/auth/api';
import { PedidoRow } from '@/features/pedidos/PedidoRow';
import { usePedidos } from '@/features/pedidos/api';
import { useMeusProdutos } from '@/features/produtos/api';
import { VendasDoMesCard } from '@/features/vendas/VendasDoMesCard';
import { resumirMes } from '@/features/vendas/resumoDoMes';
import { greeting } from '@/lib/time';
import { colors, fonts, radius } from '@/theme';

export default function InicioProdutor() {
  const router = useRouter();
  const usuario = useUsuario();
  const pedidos = usePedidos();
  const produtos = useMeusProdutos();

  const primeiroNome = usuario.data?.nome.split(' ')[0] ?? '';
  const mes = pedidos.data && resumirMes(pedidos.data);
  const novos = pedidos.data?.filter((pedido) => pedido.status === 'pendente').length;
  const refetch = () => Promise.all([pedidos.refetch(), produtos.refetch()]);

  return (
    <Screen withTabBar onRefresh={refetch} refreshing={pedidos.isRefetching}>
      <Text variant="secondary" style={styles.greeting}>
        {greeting()}
      </Text>
      <Text variant="title" accessibilityRole="header">
        {primeiroNome}
      </Text>

      {pedidos.isError || produtos.isError ? (
        <ErrorState onRetry={refetch} />
      ) : (
        <>
          {mes ? (
            <VendasDoMesCard resumo={mes} style={styles.section} />
          ) : (
            <View style={styles.section}>
              <Skeleton height={164} radius={26} />
            </View>
          )}

          <View style={styles.stats}>
            <StatCard valor={novos} rotulo="Novos pedidos" destaque />
            <StatCard valor={produtos.data?.length} rotulo="Produtos cadastrados" />
          </View>

          <Pressable
            onPress={() => router.push('/novo-produto')}
            accessibilityRole="button"
            accessibilityLabel="Cadastrar produto"
            style={({ pressed }) => [styles.shortcutPress, pressed && styles.pressed]}
          >
            <GlassView style={styles.shortcut}>
              <View style={styles.shortcutIcon}>
                <Plus size={24} color={colors.forest} />
              </View>
              <Text variant="bodyStrong" style={styles.shortcutLabel}>
                Cadastrar produto
              </Text>
              <ChevronRight size={22} color={colors.ink3} />
            </GlassView>
          </Pressable>

          <View style={styles.sectionHeader}>
            <Text variant="heading" accessibilityRole="header">
              Pedidos recentes
            </Text>
            <LinkButton
              label="Ver todos"
              tone="forest"
              strong
              onPress={() => router.navigate('/produtor/pedidos')}
            />
          </View>

          {!pedidos.data ? (
            <Skeleton height={150} radius={radius.card} />
          ) : pedidos.data.length === 0 ? (
            <EmptyState icon={NotepadText} message="Nenhum pedido por enquanto." />
          ) : (
            <GroupCard>
              {pedidos.data.slice(0, 3).map((pedido) => (
                <PedidoRow key={pedido.id} pedido={pedido} />
              ))}
            </GroupCard>
          )}
        </>
      )}
    </Screen>
  );
}

type StatCardProps = {
  valor: number | undefined;
  rotulo: string;
  destaque?: boolean;
};

function StatCard({ valor, rotulo, destaque = false }: StatCardProps) {
  return (
    <GlassView style={styles.stat}>
      {valor === undefined ? (
        <Skeleton width={48} height={34} />
      ) : (
        <Text style={styles.statValue}>{valor}</Text>
      )}
      <View style={styles.statLabel}>
        {destaque && valor !== undefined && valor > 0 && <View style={styles.dot} />}
        <Text variant="secondary" style={styles.statText}>
          {rotulo}
        </Text>
      </View>
    </GlassView>
  );
}

const styles = StyleSheet.create({
  greeting: { marginTop: 16, fontSize: 17 },
  section: { marginTop: 24 },
  stats: { flexDirection: 'row', gap: 14, marginTop: 14 },
  stat: { flex: 1, padding: 20, gap: 4 },
  statValue: { fontFamily: fonts.serif, fontSize: 34, lineHeight: 40, color: colors.ink },
  statLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statText: { flexShrink: 1 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.clay },
  shortcutPress: { marginTop: 14 },
  pressed: { opacity: 0.8 },
  shortcut: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  shortcutIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutLabel: { flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 32,
    marginBottom: 10,
  },
});
