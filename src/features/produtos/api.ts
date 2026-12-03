import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { request } from '@/api/client';
import type { Categoria, Produto, ProdutoPayload, TipoDeProducao } from '@/api/types';
import { useUsuario } from '@/features/auth/api';

const produtosKey = ['produtos'] as const;

// O GET /produtos devolve os produtos de todos; aqui ficam só os do produtor logado.
export function useMeusProdutos() {
  const usuario = useUsuario();
  const userId = usuario.data?.id;
  return useQuery({
    queryKey: produtosKey,
    queryFn: () => request<Produto[]>('/produtos'),
    enabled: userId !== undefined,
    select: (produtos) => produtos.filter((produto) => produto.user_id === userId),
  });
}

export function useCriarProduto() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: ProdutoPayload) =>
      request<Produto>('/produtos', { method: 'POST', body: payload }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: produtosKey }),
  });
}

export function useCategorias() {
  return useQuery({
    queryKey: ['categorias'],
    queryFn: () => request<Categoria[]>('/categorias'),
    staleTime: 5 * 60_000,
  });
}

export function useTiposDeProducao() {
  return useQuery({
    queryKey: ['tipos-de-producao'],
    queryFn: () => request<TipoDeProducao[]>('/tipos-de-producao'),
    staleTime: 5 * 60_000,
  });
}
