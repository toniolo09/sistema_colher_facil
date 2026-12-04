import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, gutter } from '@/theme';

import { ScreenBackground } from './ScreenBackground';
import { useTabBarSpace } from './TabBar';

type ScreenProps = {
  children: ReactNode;
  footer?: ReactNode;
  withTabBar?: boolean;
  onRefresh?: () => void;
  refreshing?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  footer,
  withTabBar = false,
  onRefresh,
  refreshing = false,
  contentStyle,
}: ScreenProps) {
  const tabBarSpace = useTabBarSpace();

  return (
    <View style={styles.root}>
      <ScreenBackground />
      <SafeAreaView style={styles.root} edges={footer ? ['top', 'bottom'] : ['top']}>
        <KeyboardAvoidingView
          style={styles.root}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.content,
              { paddingBottom: withTabBar ? tabBarSpace : 24 },
              contentStyle,
            ]}
            refreshControl={
              onRefresh ? (
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={colors.forest}
                />
              ) : undefined
            }
          >
            {children}
          </ScrollView>
          {footer && <View style={styles.footer}>{footer}</View>}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: gutter, paddingTop: 12 },
  footer: { paddingHorizontal: gutter, paddingTop: 8, paddingBottom: 8 },
});
