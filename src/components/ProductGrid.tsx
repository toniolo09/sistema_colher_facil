import { Children, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { gutter } from '@/theme';

const columnGap = 16;

export function ProductGrid({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const itemWidth = (width - gutter * 2 - columnGap) / 2;

  return (
    <View style={styles.grid}>
      {Children.map(children, (child) => (
        <View style={{ width: itemWidth }}>{child}</View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap, rowGap: 24 },
});
