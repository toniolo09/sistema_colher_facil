import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View, type ViewProps } from 'react-native';

import { colors, glassShadow, radius as radii } from '@/theme';

type GlassViewProps = ViewProps & {
  radius?: number;
};

export function GlassView({ radius = radii.card, style, children, ...props }: GlassViewProps) {
  return (
    <View style={[styles.container, { borderRadius: radius }, style]} {...props}>
      <View style={[StyleSheet.absoluteFill, styles.clip, styles.behind, { borderRadius: radius }]}>
        <BlurView tint="light" intensity={35} style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, styles.tint]} />
      </View>
      {children}
    </View>
  );
}

// Na web, uma camada absoluta é pintada por cima de ícones e campos de texto, e o desfoque
// passaria a embaçar o conteúdo. Mandamos a camada para trás dentro do próprio cartão.
const webStackingContext = Platform.OS === 'web' ? { zIndex: 0 } : {};

const styles = StyleSheet.create({
  behind: Platform.OS === 'web' ? { zIndex: -1 } : {},
  container: {
    ...webStackingContext,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...glassShadow,
  },
  clip: { overflow: 'hidden' },
  tint: { backgroundColor: colors.glass },
});
