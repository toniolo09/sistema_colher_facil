import { Pressable, StyleSheet } from 'react-native';

import { colors, glassShadow, minTouchSize } from '@/theme';

import { GlassView } from './GlassView';
import { Text } from './Text';

type Option<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = {
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <GlassView radius={20} style={styles.container} accessibilityRole="tablist">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{ selected }}
            style={[styles.option, selected && styles.selected]}
          >
            <Text
              style={[styles.label, selected && styles.selectedLabel]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </GlassView>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 5 },
  option: {
    flex: 1,
    minHeight: minTouchSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    paddingHorizontal: 2,
  },
  selected: { backgroundColor: colors.white, ...glassShadow },
  label: { fontSize: 15, color: colors.ink2 },
  selectedLabel: { color: colors.ink, fontWeight: '600' },
});
