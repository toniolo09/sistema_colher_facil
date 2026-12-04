import { StyleSheet, View } from 'react-native';

import type { StatusPedido } from '@/api/types';
import { Text } from '@/components/Text';
import { colors } from '@/theme';

import { rotuloDoStatus } from './status';

const neutralBg = '#ECE8E0';

const statusStyles: Record<StatusPedido, { color: string; background: string }> = {
  pendente: { color: colors.clay, background: colors.clayBg },
  confirmado: { color: colors.slate, background: colors.slateBg },
  enviado: { color: colors.sageInk, background: colors.sage },
  entregue: { color: colors.ink2, background: neutralBg },
  cancelado: { color: colors.ink2, background: neutralBg },
};

export function StatusBadge({ status }: { status: StatusPedido }) {
  const { color, background } = statusStyles[status];
  const label = rotuloDoStatus[status];
  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6 },
  label: { fontSize: 15, fontWeight: '600' },
});
