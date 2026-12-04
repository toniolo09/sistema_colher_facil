import { StyleSheet, View } from 'react-native';

import { GlassView } from '@/components/GlassView';
import { Text } from '@/components/Text';
import { formatMoney } from '@/lib/money';
import { colors } from '@/theme';

import type { Barra } from './resumoDoPeriodo';

const chartHeight = 120;
const integer = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

type WeeklyChartProps = {
  titulo: string;
  barras: Barra[];
};

export function WeeklyChart({ titulo, barras }: WeeklyChartProps) {
  const maior = Math.max(...barras.map((barra) => barra.valor), 0);
  // Com muitas barras não cabe rótulo em cada uma; mostramos só o início e o fim.
  const compacto = barras.length > 8;
  const ultima = barras.length - 1;
  const resumo = barras.map((barra) => `${barra.rotulo}: ${formatMoney(barra.valor)}`).join(', ');

  return (
    <GlassView style={styles.card}>
      <Text variant="bodyStrong" style={styles.title}>
        {titulo}
      </Text>
      <View
        style={[styles.bars, compacto && styles.barsCompact]}
        accessible
        accessibilityLabel={`${titulo}. ${resumo}`}
      >
        {barras.map((barra, index) => {
          const altura = maior > 0 ? Math.max((barra.valor / maior) * chartHeight, 6) : 6;
          const atual = index === ultima;
          return (
            <View key={barra.rotulo} style={[styles.column, compacto && styles.columnCompact]}>
              {!compacto && (
                <Text variant="caption" style={atual && styles.currentValue} numberOfLines={1}>
                  {integer.format(barra.valor)}
                </Text>
              )}
              <View
                style={[
                  styles.bar,
                  compacto && styles.barCompact,
                  { height: altura },
                  atual && styles.currentBar,
                ]}
              />
              {!compacto && (
                <Text variant="caption" numberOfLines={1}>
                  {barra.rotulo}
                </Text>
              )}
            </View>
          );
        })}
      </View>
      {compacto && (
        <View style={styles.axis}>
          <Text variant="caption">{barras[0]?.rotulo}</Text>
          <Text variant="caption">{barras[ultima]?.rotulo}</Text>
        </View>
      )}
    </GlassView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, gap: 16 },
  title: { color: colors.ink2 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  barsCompact: { gap: 2 },
  column: { flex: 1, alignItems: 'center', gap: 8 },
  columnCompact: { gap: 0 },
  bar: { alignSelf: 'stretch', borderRadius: 10, backgroundColor: colors.sage },
  barCompact: { borderRadius: 3 },
  currentBar: { backgroundColor: colors.forest },
  currentValue: { color: colors.ink, fontWeight: '600' },
  axis: { flexDirection: 'row', justifyContent: 'space-between' },
});
