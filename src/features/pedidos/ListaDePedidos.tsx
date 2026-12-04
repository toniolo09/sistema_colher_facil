import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Pedido } from '@/api/types';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { Skeleton } from '@/components/Skeleton';
import { radius } from '@/theme';

import { PedidoCard } from './PedidoCard';

type ListaDePedidosProps = {
  pedidos: Pedido[] | undefined;
  isError: boolean;
  onRetry: () => void;
  vazio: { icon: LucideIcon; message: string };
  acoes?: (pedido: Pedido) => ReactNode;
};

export function ListaDePedidos({ pedidos, isError, onRetry, vazio, acoes }: ListaDePedidosProps) {
  if (isError) return <ErrorState onRetry={onRetry} />;

  if (!pedidos) {
    return (
      <View style={styles.list}>
        {[0, 1].map((index) => (
          <Skeleton key={index} height={220} radius={radius.card} />
        ))}
      </View>
    );
  }

  if (pedidos.length === 0) return <EmptyState icon={vazio.icon} message={vazio.message} />;

  return (
    <View style={styles.list}>
      {pedidos.map((pedido) => (
        <PedidoCard key={pedido.id} pedido={pedido} acoes={acoes?.(pedido)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 14 },
});
