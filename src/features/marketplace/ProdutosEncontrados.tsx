import { useRouter } from 'expo-router';
import { Search, Sprout } from 'lucide-react-native';

import type { Produto } from '@/api/types';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { ProductCard } from '@/components/ProductCard';
import { ProductGrid } from '@/components/ProductGrid';
import { ProductGridSkeleton } from '@/features/produtos/ProductGridSkeleton';

type ProdutosEncontradosProps = {
  produtos: Produto[] | undefined;
  filtrados: Produto[];
  isError: boolean;
  onRetry: () => void;
};

export function ProdutosEncontrados({
  produtos,
  filtrados,
  isError,
  onRetry,
}: ProdutosEncontradosProps) {
  const router = useRouter();

  if (isError) return <ErrorState onRetry={onRetry} />;
  if (!produtos) return <ProductGridSkeleton />;
  if (produtos.length === 0) {
    return <EmptyState icon={Sprout} message="Ainda não há produtos à venda." />;
  }
  if (filtrados.length === 0) {
    return <EmptyState icon={Search} message="Nenhum alimento encontrado." />;
  }

  return (
    <ProductGrid>
      {filtrados.map((produto) => (
        <ProductCard
          key={produto.id}
          produto={produto}
          onPress={() =>
            router.push({ pathname: '/produto/[id]', params: { id: String(produto.id) } })
          }
        />
      ))}
    </ProductGrid>
  );
}
