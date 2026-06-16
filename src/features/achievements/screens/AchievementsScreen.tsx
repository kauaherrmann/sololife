import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/theme';
import { useAchievementsQuery } from '../hooks/useAchievementsQuery';

const achievements = ['7 dias seguidos', '30 dias seguidos', '100 treinos', '100 horas estudadas'];

export function AchievementsScreen() {
  const { data } = useAchievementsQuery();
  const source = data?.map((item) => item.title) ?? achievements;

  return (
    <Screen>
      <Text style={styles.title}>Conquistas</Text>
      <Text style={styles.subtitle}>Trofeus liberados automaticamente pelo seu desempenho.</Text>

      <View style={styles.card}>
        {source.map((item) => (
          <View key={item} style={styles.row}>
            <Text style={styles.bullet}>★</Text>
            <Text style={styles.text}>{item}</Text>
          </View>
        ))}
      </View>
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
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bullet: {
    color: colors.purple,
    fontSize: 16,
    width: 20,
  },
  text: {
    color: colors.textPrimary,
    fontSize: 15,
  },
});
