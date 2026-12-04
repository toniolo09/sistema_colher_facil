import type { Pedido, StatusPedido } from '@/api/types';

export const rotuloDoStatus: Record<StatusPedido, string> = {
  pendente: 'Novo',
  confirmado: 'Em preparo',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
};

// Um pedido só vira venda depois que o produtor aceita; novos e cancelados ficam de fora.
export function contaComoVenda(pedido: Pedido) {
  return pedido.status !== 'pendente' && pedido.status !== 'cancelado';
}
