import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

import { Text } from './Text';

function initials(nome: string) {
  const parts = nome.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';
  return (first + last).toUpperCase();
}

type AvatarProps = {
  nome: string;
  size?: number;
  ring?: boolean;
};

export function Avatar({ nome, size = 48, ring = false }: AvatarProps) {
  return (
    <View
      accessible
      accessibilityLabel={nome}
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
        ring && styles.ring,
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.36 }]} maxFontSizeMultiplier={1.2}>
        {initials(nome)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: colors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: { borderWidth: 4, borderColor: colors.white },
  initials: { color: colors.forest, fontWeight: '600' },
});
