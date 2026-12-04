import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Pedido } from '@/api/types';
import { GlassView } from '@/components/GlassView';
import { Text } from '@/components/Text';
import { decimalToNumber, formatMoney } from '@/lib/money';
import { timeAgo } from '@/lib/time';
import { colors } from '@/theme';

import { StatusBadge } from './StatusBadge';
import { valorDoPedido } from './valor';

type PedidoCardProps = {
  pedido: Pedido;
  acoes?: ReactNode;
};

export function PedidoCard({ pedido, acoes }: PedidoCardProps) {
  return (
    <GlassView style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text variant="bodyStrong">Pedido nº {pedido.id}</Text>
          <Text variant="caption">{timeAgo(pedido.created_at)}</Text>
        </View>
        <StatusBadge status={pedido.status} />
      </View>

      <View style={styles.items}>
        {pedido.produtos.map((item) => (
          <View key={item.id} style={styles.item}>
            <Text variant="secondary" style={styles.quantity}>
              {item.pivot.quantidade}×
            </Text>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.nome}
            </Text>
            <Text>
              {formatMoney(decimalToNumber(item.pivot.preco_unitario) * item.pivot.quantidade)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.total}>
        <Text variant="secondary">Total</Text>
        <Text variant="heading">{formatMoney(valorDoPedido(pedido))}</Text>
      </View>

      {acoes && <View style={styles.actions}>{acoes}</View>}
    </GlassView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerText: { flex: 1, gap: 2 },
  items: { gap: 8 },
  item: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  quantity: { minWidth: 32 },
  itemName: { flex: 1 },
  total: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 14,
  },
  actions: { flexDirection: 'row', gap: 12 },
});
