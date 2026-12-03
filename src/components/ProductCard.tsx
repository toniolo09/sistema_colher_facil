import { Pressable, StyleSheet, View } from 'react-native';

import type { Produto } from '@/api/types';
import { decimalToNumber, formatMoney } from '@/lib/money';
import { radius } from '@/theme';

import { ProductImage } from './ProductImage';
import { Text } from './Text';

type ProductCardProps = {
  produto: Produto;
  onPress?: () => void;
};

export function ProductCard({ produto, onPress }: ProductCardProps) {
  const preco = formatMoney(decimalToNumber(produto.preco));

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${produto.nome}, ${preco}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <ProductImage imagem={produto.imagem} style={styles.image} />
      <View style={styles.info}>
        <Text variant="bodyStrong" numberOfLines={2}>
          {produto.nome}
        </Text>
        <Text variant="bodyStrong">{preco}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  pressed: { opacity: 0.8 },
  image: { aspectRatio: 1.3, borderRadius: radius.card },
  info: { gap: 2 },
});
