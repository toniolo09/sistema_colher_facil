import { Image } from 'expo-image';
import { Sprout } from 'lucide-react-native';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '@/theme';

type ProductImageProps = {
  imagem: string | null;
  style?: StyleProp<ViewStyle>;
  iconSize?: number;
};

// O backend guarda `imagem` como texto livre; só tratamos como foto quando é uma URL.
function isUrl(value: string | null): value is string {
  return value !== null && /^https?:\/\//.test(value);
}

export function ProductImage({ imagem, style, iconSize = 32 }: ProductImageProps) {
  return (
    <View style={[styles.frame, style]}>
      {isUrl(imagem) ? (
        <Image source={{ uri: imagem }} style={StyleSheet.absoluteFill} contentFit="cover" />
      ) : (
        <Sprout size={iconSize} color={colors.sageInk} strokeWidth={1.5} opacity={0.6} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.sage,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
