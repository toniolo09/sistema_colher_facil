import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { request } from '@/api/client';
import type { Categoria, Produto, ProdutoPayload, TipoDeProducao } from '@/api/types';
import { useUsuario } from '@/features/auth/api';

const produtosKey = ['produtos'] as const;

const buscarProdutos = () => request<Produto[]>('/produtos');

export function useProdutos() {
  return useQuery({ queryKey: produtosKey, queryFn: buscarProdutos });
}

// O GET /produtos devolve os produtos de todos; aqui ficam só os de um produtor.
export function useProdutosDoProdutor(produtorId: number | undefined) {
  return useQuery({
    queryKey: produtosKey,
    queryFn: buscarProdutos,
    enabled: produtorId !== undefined,
    select: (produtos) => produtos.filter((produto) => produto.user_id === produtorId),
  });
}

export function useMeusProdutos() {
  const usuario = useUsuario();
  return useProdutosDoProdutor(usuario.data?.id);
}

export function useProduto(id: number) {
  return useQuery({
    queryKey: [...produtosKey, id],
    queryFn: () => request<Produto>(`/produtos/${id}`),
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
