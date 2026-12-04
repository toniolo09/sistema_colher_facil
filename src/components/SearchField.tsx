import { Search } from 'lucide-react-native';
import { StyleSheet, TextInput } from 'react-native';

import { colors, radius, textStyles } from '@/theme';

import { GlassView } from './GlassView';

type SearchFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoFocus?: boolean;
};

export function SearchField({ value, onChangeText, placeholder, autoFocus }: SearchFieldProps) {
  return (
    <GlassView radius={radius.card} style={styles.container}>
      <Search size={22} color={colors.ink2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.ink3}
        accessibilityLabel={placeholder}
        autoFocus={autoFocus}
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        style={[textStyles.body, styles.input]}
      />
    </GlassView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    minHeight: 54,
  },
  input: { flex: 1, paddingVertical: 12 },
});
