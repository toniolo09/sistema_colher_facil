import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { request } from '@/api/client';
import type { Pedido, PedidoPayload, StatusPedido } from '@/api/types';

const pedidosKey = ['pedidos'] as const;

// O backend já devolve só os pedidos do usuário logado, do mais recente ao mais antigo.
export function usePedidos() {
  return useQuery({
    queryKey: pedidosKey,
    queryFn: () => request<Pedido[]>('/pedidos'),
  });
}

type MudancaDeStatus = { id: number; status: StatusPedido };

export function useMudarStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: MudancaDeStatus) =>
      request<Pedido>(`/pedidos/${id}`, { method: 'PATCH', body: { status } }),
    // O pedido muda de aba na hora; se a API recusar, voltamos ao estado anterior.
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: pedidosKey });
      const anterior = queryClient.getQueryData<Pedido[]>(pedidosKey);
      queryClient.setQueryData<Pedido[]>(pedidosKey, (pedidos) =>
        pedidos?.map((pedido) => (pedido.id === id ? { ...pedido, status } : pedido)),
      );
      return { anterior };
    },
    onError: (_erro, _mudanca, contexto) => {
      queryClient.setQueryData(pedidosKey, contexto?.anterior);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: pedidosKey }),
  });
}

export function useCriarPedido() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: PedidoPayload) =>
      request<Pedido>('/pedidos', { method: 'POST', body: payload }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: pedidosKey }),
  });
}
