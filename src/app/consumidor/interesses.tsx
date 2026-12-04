import { Heart } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import type { Pedido } from '@/api/types';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { ListaDePedidos } from '@/features/pedidos/ListaDePedidos';
import { useMudarStatus, usePedidos } from '@/features/pedidos/api';
import { colors } from '@/theme';

export default function Interesses() {
  const pedidos = usePedidos();
  const mudarStatus = useMudarStatus();

  // O backend só deixa o consumidor cancelar enquanto o pedido está pendente.
  function acoes(pedido: Pedido) {
    if (pedido.status !== 'pendente') return null;
    return (
      <Button
        label="Cancelar pedido"
        variant="secondary"
        onPress={() => mudarStatus.mutate({ id: pedido.id, status: 'cancelado' })}
        style={styles.action}
      />
    );
  }

  return (
    <Screen withTabBar onRefresh={() => pedidos.refetch()} refreshing={pedidos.isRefetching}>
      <Text variant="title" style={styles.title} accessibilityRole="header">
        Interesses
      </Text>

      {mudarStatus.isError && (
        <Text variant="secondary" style={styles.error} accessibilityLiveRegion="polite">
          Não conseguimos cancelar o pedido. Tente de novo.
        </Text>
      )}

      <View>
        <ListaDePedidos
          pedidos={pedidos.data}
          isError={pedidos.isError}
          onRetry={() => pedidos.refetch()}
          vazio={{
            icon: Heart,
            message: 'Quando você tiver interesse em um produto, ele aparece aqui.',
          }}
          acoes={acoes}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 8, marginBottom: 24 },
  action: { flex: 1 },
  error: { color: colors.clay, textAlign: 'center', marginBottom: 12 },
});
