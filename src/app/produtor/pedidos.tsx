import { NotepadText } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Pedido, StatusPedido } from '@/api/types';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Text } from '@/components/Text';
import { ListaDePedidos } from '@/features/pedidos/ListaDePedidos';
import { useMudarStatus, usePedidos } from '@/features/pedidos/api';
import { colors } from '@/theme';

type Aba = 'novos' | 'preparo' | 'enviados' | 'concluidos';

const statusDaAba: Record<Aba, StatusPedido[]> = {
  novos: ['pendente'],
  preparo: ['confirmado'],
  enviados: ['enviado'],
  concluidos: ['entregue', 'cancelado'],
};

const vazioDaAba: Record<Aba, string> = {
  novos: 'Nenhum pedido novo por enquanto.',
  preparo: 'Nenhum pedido em preparo.',
  enviados: 'Nenhum pedido enviado.',
  concluidos: 'Nenhum pedido concluído ainda.',
};

export default function Pedidos() {
  const pedidos = usePedidos();
  const mudarStatus = useMudarStatus();
  const [aba, setAba] = useState<Aba>('novos');

  const novos = pedidos.data?.filter((pedido) => pedido.status === 'pendente').length ?? 0;
  const daAba = pedidos.data?.filter((pedido) => statusDaAba[aba].includes(pedido.status));

  const opcoes = [
    { value: 'novos', label: novos > 0 ? `Novos ${novos}` : 'Novos' },
    { value: 'preparo', label: 'Preparo' },
    { value: 'enviados', label: 'Enviados' },
    { value: 'concluidos', label: 'Concluídos' },
  ] as const;

  function acoes(pedido: Pedido) {
    const mudar = (status: StatusPedido) => mudarStatus.mutate({ id: pedido.id, status });

    if (pedido.status === 'pendente') {
      return (
        <>
          <Button
            label="Recusar"
            variant="secondary"
            onPress={() => mudar('cancelado')}
            style={styles.action}
          />
          <Button
            label="Aceitar pedido"
            onPress={() => mudar('confirmado')}
            style={styles.action}
          />
        </>
      );
    }
    if (pedido.status === 'confirmado') {
      return (
        <Button
          label="Marcar como enviado"
          onPress={() => mudar('enviado')}
          style={styles.action}
        />
      );
    }
    if (pedido.status === 'enviado') {
      return (
        <Button
          label="Marcar como entregue"
          onPress={() => mudar('entregue')}
          style={styles.action}
        />
      );
    }
    return null;
  }

  return (
    <Screen withTabBar onRefresh={() => pedidos.refetch()} refreshing={pedidos.isRefetching}>
      <Text variant="title" style={styles.title} accessibilityRole="header">
        Pedidos
      </Text>
      <SegmentedControl options={opcoes} value={aba} onChange={setAba} />

      {mudarStatus.isError && (
        <Text variant="secondary" style={styles.error} accessibilityLiveRegion="polite">
          Não conseguimos atualizar o pedido. Tente de novo.
        </Text>
      )}

      <View style={styles.list}>
        <ListaDePedidos
          pedidos={daAba}
          isError={pedidos.isError}
          onRetry={() => pedidos.refetch()}
          vazio={{ icon: NotepadText, message: vazioDaAba[aba] }}
          acoes={acoes}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 8, marginBottom: 20 },
  list: { marginTop: 20 },
  action: { flex: 1 },
  error: { color: colors.clay, textAlign: 'center', marginTop: 12 },
});
