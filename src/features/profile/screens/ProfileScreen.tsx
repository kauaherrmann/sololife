import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/theme';
import { useProfileQuery } from '../hooks/useProfileQuery';

export function ProfileScreen() {
  const { data: profile } = useProfileQuery();
  const { logout } = useAuth();

  return (
    <Screen>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.subtitle}>Sua representacao, metas e estatisticas gerais.</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{profile?.name ?? 'Usuario SoloLife'}</Text>
        <Text style={styles.text}>Classe principal: {profile?.mainClass ?? 'Construtor'}</Text>
        <Text style={styles.text}>
          Objetivos: {profile?.lifeGoals?.join(', ') ?? 'Carreira, Shape atletico, Apartamento moderno'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Estatisticas</Text>
        <Text style={styles.text}>Missoes concluidas: 42</Text>
        <Text style={styles.text}>Maior streak: 12 dias</Text>
        <Text style={styles.text}>Nivel atual: 2</Text>
      </View>

      <Pressable style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Sair da conta</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  section: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  text: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radii.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  logoutText: {
    color: colors.danger,
    fontWeight: '700',
  },
});
