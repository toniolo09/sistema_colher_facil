import { Pressable, StyleSheet } from 'react-native';

import { colors, minTouchSize } from '@/theme';

import { Text } from './Text';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  plain?: boolean;
};

export function Chip({ label, selected, onPress, plain = false }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.base,
        selected ? styles.selected : !plain && styles.outlined,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: minTouchSize,
    paddingHorizontal: 18,
    borderRadius: 14,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  outlined: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderColor: colors.glassBorder,
  },
  selected: { backgroundColor: colors.forest },
  pressed: { opacity: 0.75 },
  label: { fontSize: 16, color: colors.ink2 },
  selectedLabel: { color: colors.white, fontWeight: '500' },
});
