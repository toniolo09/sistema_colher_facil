import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { Text } from '@/components/Text';
import { ProdutosEncontrados } from '@/features/marketplace/ProdutosEncontrados';
import { useProdutos } from '@/features/produtos/api';
import { matchesSearch } from '@/lib/search';

export default function Buscar() {
  const produtos = useProdutos();
  const [busca, setBusca] = useState('');
  const filtrados = (produtos.data ?? []).filter((produto) => matchesSearch(produto.nome, busca));

  return (
    <Screen withTabBar>
      <Text variant="title" style={styles.title} accessibilityRole="header">
        Buscar
      </Text>
      <View style={styles.field}>
        <SearchField
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar alimentos"
          autoFocus
        />
      </View>
      {busca.trim() === '' ? (
        <EmptyState icon={Search} message="Digite o nome de um alimento, como tomate ou queijo." />
      ) : (
        <ProdutosEncontrados
          produtos={produtos.data}
          filtrados={filtrados}
          isError={produtos.isError}
          onRetry={() => produtos.refetch()}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 8 },
  field: { marginTop: 20, marginBottom: 20 },
});
