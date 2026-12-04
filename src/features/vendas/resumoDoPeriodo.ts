import type { Pedido } from '@/api/types';
import { contaComoVenda } from '@/features/pedidos/status';
import { valorDoPedido } from '@/features/pedidos/valor';
import { parseTimestamp } from '@/lib/time';

const diaMs = 24 * 60 * 60 * 1000;
const diasDaSemana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

export const periodos = [
  { value: '7d', label: '7 dias', descricao: 'últimos 7 dias', dias: 7 },
  { value: '30d', label: '30 dias', descricao: 'últimos 30 dias', dias: 30 },
  { value: '3m', label: '3 meses', descricao: 'últimos 3 meses', dias: 90 },
  { value: 'ano', label: 'Ano', descricao: 'últimos 12 meses', dias: 365 },
] as const;

export type Periodo = (typeof periodos)[number]['value'];

export type Barra = { rotulo: string; valor: number };

function inicioDoDia(data: Date) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

function maisVendido(pedidos: Pedido[]) {
  const quantidades = new Map<number, { nome: string; quantidade: number }>();
  for (const pedido of pedidos) {
    for (const item of pedido.produtos) {
      const atual = quantidades.get(item.id) ?? { nome: item.nome, quantidade: 0 };
      atual.quantidade += item.pivot.quantidade;
      quantidades.set(item.id, atual);
    }
  }
  let melhor: { nome: string; quantidade: number } | null = null;
  for (const produto of quantidades.values()) {
    if (!melhor || produto.quantidade > melhor.quantidade) melhor = produto;
  }
  return melhor;
}

export function resumirPeriodo(pedidos: Pedido[], periodo: Periodo, agora = new Date()) {
  const { dias } = periodos.find((item) => item.value === periodo) ?? periodos[1];
  const inicio = inicioDoDia(agora).getTime() - (dias - 1) * diaMs;
  const vendas = pedidos.filter(
    (pedido) => contaComoVenda(pedido) && parseTimestamp(pedido.created_at).getTime() >= inicio,
  );

  const total = vendas.reduce((soma, pedido) => soma + valorDoPedido(pedido), 0);

  // Em 7 dias a barra é diária; nos outros períodos é semanal, e a última semana pode ser parcial.
  const diasPorBarra = periodo === '7d' ? 1 : 7;
  const barras: Barra[] = Array.from({ length: Math.ceil(dias / diasPorBarra) }, (_, index) => ({
    rotulo:
      diasPorBarra === 1
        ? diasDaSemana[new Date(inicio + index * diaMs).getDay()]
        : `Sem ${index + 1}`,
    valor: 0,
  }));
  for (const pedido of vendas) {
    const deslocamento = parseTimestamp(pedido.created_at).getTime() - inicio;
    const index = Math.min(Math.floor(deslocamento / (diasPorBarra * diaMs)), barras.length - 1);
    barras[index].valor += valorDoPedido(pedido);
  }

  return {
    total,
    quantidade: vendas.length,
    ticketMedio: vendas.length > 0 ? total / vendas.length : 0,
    maisVendido: maisVendido(vendas),
    barras,
    porDia: diasPorBarra === 1,
    // Os pedidos chegam do mais recente para o mais antigo.
    ultimas: vendas.slice(0, 5),
  };
}
