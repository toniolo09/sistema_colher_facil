import { Redirect } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ErrorState } from '@/components/ErrorState';
import { Screen } from '@/components/Screen';
import { useUsuario } from '@/features/auth/api';
import { useSession } from '@/features/auth/session';

export default function Index() {
  const { token } = useSession();
  const usuario = useUsuario();

  if (token === null) return <Redirect href="/entrar" />;

  if (usuario.isError) {
    return (
      <Screen contentStyle={styles.center}>
        <ErrorState onRetry={() => usuario.refetch()} />
      </Screen>
    );
  }

  if (usuario.data?.tipo_usuario === 'consumidor') return <Redirect href="/consumidor" />;
  return <Redirect href="/produtor" />;
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center' },
});
