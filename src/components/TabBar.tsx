import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, gutter } from '@/theme';

import { GlassView } from './GlassView';
import { Text } from './Text';

const barHeight = 76;
const barRadius = 30;

function useBarBottom() {
  const insets = useSafeAreaInsets();
  return Math.max(insets.bottom - 8, 12);
}

export function useTabBarSpace() {
  return barHeight + useBarBottom() + 24;
}

export function TabBar({ style, children, ...props }: ViewProps) {
  const bottom = useBarBottom();
  return (
    <View style={[styles.wrapper, { bottom }]} pointerEvents="box-none">
      <GlassView radius={barRadius} style={[styles.bar, style]} {...props}>
        {children}
      </GlassView>
    </View>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  icon: LucideIcon;
  label: string;
};

export function TabButton({ icon: Icon, label, isFocused = false, ...props }: TabButtonProps) {
  const color = isFocused ? colors.forest : colors.ink2;
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: isFocused }}
      style={styles.button}
    >
      <Icon size={24} color={color} strokeWidth={isFocused ? 2.2 : 1.8} />
      <Text
        style={[styles.label, { color }, isFocused && styles.labelFocused]}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
      >
        {label}
      </Text>
      <View style={[styles.dot, isFocused && styles.dotVisible]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: 'absolute', left: gutter - 6, right: gutter - 6 },
  bar: {
    minHeight: barHeight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  button: {
    flex: 1,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  label: { fontSize: 12, lineHeight: 15 },
  labelFocused: { fontWeight: '600' },
  dot: { width: 5, height: 5, borderRadius: 3 },
  dotVisible: { backgroundColor: colors.clay },
});
