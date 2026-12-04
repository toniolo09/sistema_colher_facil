import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Minus, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Produto } from '@/api/types';
import { Button } from '@/components/Button';
import { ErrorState } from '@/components/ErrorState';
import { GlassView } from '@/components/GlassView';
import { IconButton } from '@/components/IconButton';
import { ProductImage } from '@/components/ProductImage';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { useCriarPedido } from '@/features/pedidos/api';
import { useCategorias, useProduto, useProdutosDoProdutor } from '@/features/produtos/api';
import { decimalToNumber, formatMoney } from '@/lib/money';
import { colors, gutter, minTouchSize, radius } from '@/theme';

const heroHeight = 320;

export default function DetalheProduto() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const produto = useProduto(Number(id));

  if (produto.isError) {
    return (
      <Screen>
        <IconButton icon={ArrowLeft} accessibilityLabel="Voltar" onPress={() => router.back()} />
        <ErrorState onRetry={() => produto.refetch()} />
      </Screen>
    );
  }

  return produto.data ? <Detalhe produto={produto.data} /> : <DetalheSkeleton />;
}

function Detalhe({ produto }: { produto: Produto }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const categorias = useCategorias();
  const doMesmoProdutor = useProdutosDoProdutor(produto.user_id);
  const interesse = useCriarPedido();
  const [quantidade, setQuantidade] = useState(1);

  const preco = decimalToNumber(produto.preco);
  const categoria = categorias.data?.find((item) => item.id === produto.categoria_id);
  const outros = (doMesmoProdutor.data ?? []).filter((item) => item.id !== produto.id);

  function registrarInteresse() {
    interesse.mutate({ produtos: [{ produto_id: produto.id, quantidade }] });
  }

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <ProductImage
          imagem={produto.imagem}
          iconSize={72}
          style={{ height: heroHeight + insets.top }}
        />
        <View style={styles.sheet}>
          {categoria && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{categoria.nome}</Text>
            </View>
          )}
          <Text variant="title" accessibilityRole="header">
            {produto.nome}
          </Text>
          <Text style={styles.price}>{formatMoney(preco)}</Text>
          {produto.descricao && (
            <Text variant="secondary" style={styles.description}>
              {produto.descricao}
            </Text>
          )}

          {outros.length > 0 && (
            <View style={styles.more}>
              <View style={styles.divider} />
              <Text variant="label">Mais deste produtor</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.moreScroll}
                contentContainerStyle={styles.moreContent}
              >
                {outros.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() =>
                      router.push({ pathname: '/produto/[id]', params: { id: String(item.id) } })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={item.nome}
                    style={styles.moreItem}
                  >
                    <ProductImage imagem={item.imagem} iconSize={24} style={styles.moreImage} />
                    <Text variant="caption" numberOfLines={1}>
                      {item.nome}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={[styles.back, { top: insets.top + 8 }]}>
        <IconButton icon={ArrowLeft} accessibilityLabel="Voltar" onPress={() => router.back()} />
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        {interesse.isError && (
          <Text variant="secondary" style={styles.error} accessibilityLiveRegion="polite">
            Não conseguimos registrar seu interesse. Tente de novo.
          </Text>
        )}
        {interesse.isSuccess ? (
          <View style={styles.success} accessibilityLiveRegion="polite">
            <Text variant="bodyStrong" style={styles.successText}>
              Interesse enviado ao produtor.
            </Text>
            <Button
              label="Ver meus interesses"
              variant="secondary"
              onPress={() => router.navigate('/consumidor/interesses')}
            />
          </View>
        ) : (
          <View style={styles.footerRow}>
            <QuantityStepper value={quantidade} onChange={setQuantidade} />
            <Button
              label={`Tenho interesse · ${formatMoney(preco * quantidade)}`}
              onPress={registrarInteresse}
              loading={interesse.isPending}
              style={styles.footerButton}
            />
          </View>
        )}
      </View>
    </View>
  );
}

function QuantityStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <GlassView radius={radius.control} style={styles.stepper}>
      <Pressable
        onPress={() => onChange(value - 1)}
        disabled={value <= 1}
        accessibilityRole="button"
        accessibilityLabel="Diminuir quantidade"
        style={[styles.stepperButton, value <= 1 && styles.disabled]}
      >
        <Minus size={22} color={colors.ink} />
      </Pressable>
      <Text variant="bodyStrong" style={styles.quantity} accessibilityLiveRegion="polite">
        {value}
      </Text>
      <Pressable
        onPress={() => onChange(value + 1)}
        accessibilityRole="button"
        accessibilityLabel="Aumentar quantidade"
        style={styles.stepperButton}
      >
        <Plus size={22} color={colors.ink} />
      </Pressable>
    </GlassView>
  );
}

function DetalheSkeleton() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <Skeleton height={heroHeight + insets.top} radius={0} />
      <View style={[styles.sheet, styles.skeletonSheet]}>
        <Skeleton width="70%" height={36} />
        <Skeleton width="35%" height={26} />
        <Skeleton height={60} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  sheet: {
    marginTop: -32,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.paper,
    paddingHorizontal: gutter,
    paddingTop: 28,
    gap: 8,
  },
  skeletonSheet: { gap: 14 },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.sage,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 6,
  },
  tagText: { fontSize: 15, fontWeight: '600', color: colors.sageInk },
  price: { fontSize: 24, fontWeight: '600', color: colors.ink },
  description: { fontSize: 17, lineHeight: 24, marginTop: 4 },
  more: { gap: 14, marginTop: 12 },
  divider: { height: 1, backgroundColor: colors.line, marginBottom: 8 },
  moreScroll: { marginHorizontal: -gutter },
  moreContent: { paddingHorizontal: gutter, gap: 12 },
  moreItem: { width: 76, gap: 6 },
  moreImage: { width: 76, height: 76, borderRadius: 18 },
  back: { position: 'absolute', left: gutter },
  footer: { paddingHorizontal: gutter, paddingTop: 10, gap: 8 },
  footerRow: { flexDirection: 'row', gap: 12 },
  footerButton: { flex: 1 },
  stepper: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 4 },
  stepperButton: {
    width: minTouchSize,
    height: minTouchSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.35 },
  quantity: { minWidth: 28, textAlign: 'center', fontSize: 20 },
  error: { color: colors.clay, textAlign: 'center' },
  success: { gap: 10 },
  successText: { color: colors.sageInk, textAlign: 'center' },
});
