import { House, LogOut, Mail, Phone, type LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ErrorState } from '@/components/ErrorState';
import { GroupCard } from '@/components/GroupCard';
import { LinkButton } from '@/components/LinkButton';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { useSair, useUsuario } from '@/features/auth/api';
import { colors } from '@/theme';

export function PerfilScreen() {
  const usuario = useUsuario();
  const sair = useSair();
  const dados = usuario.data;

  if (usuario.isError) {
    return (
      <Screen withTabBar>
        <ErrorState onRetry={() => usuario.refetch()} />
      </Screen>
    );
  }

  return (
    <Screen withTabBar>
      <View style={styles.header}>
        {dados ? (
          <>
            <Avatar nome={dados.nome} size={96} ring />
            <Text variant="title" style={styles.center} accessibilityRole="header">
              {dados.nome}
            </Text>
            <Text variant="secondary" style={styles.center}>
              {dados.tipo_usuario === 'consumidor' ? 'Consumidor' : 'Produtor'}
            </Text>
          </>
        ) : (
          <>
            <Skeleton width={96} height={96} radius={48} />
            <Skeleton width={200} height={32} />
          </>
        )}
      </View>

      {dados && (
        <GroupCard>
          {dados.nome_propriedade && (
            <InfoRow icon={House} label="Propriedade" value={dados.nome_propriedade} />
          )}
          <InfoRow icon={Phone} label="Telefone ou WhatsApp" value={dados.telefone} />
          <InfoRow icon={Mail} label="E-mail" value={dados.email} />
        </GroupCard>
      )}

      <View style={styles.logout}>
        <LinkButton
          label="Sair da conta"
          tone="clay"
          strong
          icon={LogOut}
          onPress={() => sair.mutate()}
        />
      </View>
    </Screen>
  );
}

type InfoRowProps = {
  icon: LucideIcon;
  label: string;
  value: string;
};

function InfoRow({ icon: Icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.row} accessible accessibilityLabel={`${label}: ${value}`}>
      <Icon size={22} color={colors.ink2} />
      <View style={styles.rowText}>
        <Text variant="caption">{label}</Text>
        <Text>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: 8, marginTop: 24, marginBottom: 28 },
  center: { textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 16 },
  rowText: { flex: 1, gap: 2 },
  logout: { marginTop: 20, alignItems: 'center' },
});
