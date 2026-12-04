import { useRouter } from 'expo-router';
import { Package, Plus, Search } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { IconButton } from '@/components/IconButton';
import { ProductCard } from '@/components/ProductCard';
import { ProductGrid } from '@/components/ProductGrid';
import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { Text } from '@/components/Text';
import { CategoryChips } from '@/features/produtos/CategoryChips';
import { ProductGridSkeleton } from '@/features/produtos/ProductGridSkeleton';
import { useCategorias, useMeusProdutos } from '@/features/produtos/api';
import { matchesSearch } from '@/lib/search';

export default function MeusProdutos() {
  const router = useRouter();
  const produtos = useMeusProdutos();
  const categorias = useCategorias();
  const [busca, setBusca] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | null>(null);

  const lista = produtos.data ?? [];
  const categoriasUsadas = (categorias.data ?? []).flatMap((categoria) => {
    const total = lista.filter((produto) => produto.categoria_id === categoria.id).length;
    return total > 0 ? [{ id: categoria.id, label: `${categoria.nome} ${total}` }] : [];
  });

  const filtrados = lista.filter(
    (produto) =>
      (categoriaId === null || produto.categoria_id === categoriaId) &&
      matchesSearch(produto.nome, busca),
  );

  return (
    <Screen withTabBar onRefresh={() => produtos.refetch()} refreshing={produtos.isRefetching}>
      <View style={styles.header}>
        <Text variant="title" accessibilityRole="header">
          Produtos
        </Text>
        <IconButton
          icon={Plus}
          variant="primary"
          accessibilityLabel="Cadastrar produto"
          onPress={() => router.push('/novo-produto')}
        />
      </View>

      <View style={styles.filters}>
        <SearchField value={busca} onChangeText={setBusca} placeholder="Buscar nos meus produtos" />
        {lista.length > 0 && (
          <CategoryChips
            todosLabel={`Todos ${lista.length}`}
            options={categoriasUsadas}
            selected={categoriaId}
            onChange={setCategoriaId}
          />
        )}
      </View>

      {produtos.isError ? (
        <ErrorState onRetry={() => produtos.refetch()} />
      ) : !produtos.data ? (
        <ProductGridSkeleton />
      ) : lista.length === 0 ? (
        <EmptyState icon={Package} message="Você ainda não cadastrou produtos." />
      ) : filtrados.length === 0 ? (
        <EmptyState icon={Search} message="Nenhum produto encontrado." />
      ) : (
        <ProductGrid>
          {filtrados.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))}
        </ProductGrid>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  filters: { gap: 16, marginTop: 20, marginBottom: 20 },
});
