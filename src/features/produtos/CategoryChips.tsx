import { ScrollView, StyleSheet } from 'react-native';

import { Chip } from '@/components/Chip';
import { gutter } from '@/theme';

export type CategoryOption = { id: number; label: string };

type CategoryChipsProps = {
  todosLabel: string;
  options: CategoryOption[];
  selected: number | null;
  onChange: (id: number | null) => void;
};

export function CategoryChips({ todosLabel, options, selected, onChange }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      <Chip label={todosLabel} selected={selected === null} onPress={() => onChange(null)} plain />
      {options.map((option) => (
        <Chip
          key={option.id}
          label={option.label}
          selected={selected === option.id}
          onPress={() => onChange(option.id)}
          plain
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { marginHorizontal: -gutter, flexGrow: 0 },
  content: { paddingHorizontal: gutter, gap: 8 },
});
