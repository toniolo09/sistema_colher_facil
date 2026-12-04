import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { Text } from '@/components/Text';
import { ProdutosEncontrados } from '@/features/marketplace/ProdutosEncontrados';
import { CategoryChips } from '@/features/produtos/CategoryChips';
import { useCategorias, useProdutos } from '@/features/produtos/api';
import { matchesSearch } from '@/lib/search';

export default function Marketplace() {
  const produtos = useProdutos();
  const categorias = useCategorias();
  const [busca, setBusca] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | null>(null);

  const filtrados = (produtos.data ?? []).filter(
    (produto) =>
      (categoriaId === null || produto.categoria_id === categoriaId) &&
      matchesSearch(produto.nome, busca),
  );

  return (
    <Screen withTabBar onRefresh={() => produtos.refetch()} refreshing={produtos.isRefetching}>
      <Text variant="title" style={styles.title} accessibilityRole="header">
        O que vai pra{'\n'}mesa hoje?
      </Text>

      <View style={styles.filters}>
        <SearchField value={busca} onChangeText={setBusca} placeholder="Buscar alimentos" />
        {categorias.data && categorias.data.length > 0 && (
          <CategoryChips
            todosLabel="Todos"
            options={categorias.data.map((categoria) => ({
              id: categoria.id,
              label: categoria.nome,
            }))}
            selected={categoriaId}
            onChange={setCategoriaId}
          />
        )}
      </View>

      <ProdutosEncontrados
        produtos={produtos.data}
        filtrados={filtrados}
        isError={produtos.isError}
        onRetry={() => produtos.refetch()}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: 8 },
  filters: { gap: 16, marginTop: 20, marginBottom: 20 },
});
