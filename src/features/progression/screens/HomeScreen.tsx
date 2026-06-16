import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ProgressCard, Screen } from '@/components';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/theme';
import { useMissionsQuery } from '@/features/missions/hooks/useMissionsQuery';
import { useProgressQuery } from '../hooks/useProgressQuery';

const pendingMissions = [
  { title: 'Treinar 45 minutos', xp: 20 },
  { title: 'Estudar 1 hora', xp: 15 },
  { title: 'Dormir 8 horas', xp: 10 },
];

export function HomeScreen() {
  const { data: progress } = useProgressQuery();
  const { data: missions } = useMissionsQuery();

  const pending = missions?.filter((item) => item.status === 'Pendente') ?? pendingMissions;
  const completedToday = missions?.filter((item) => item.status === 'Concluida').length ?? 2;
  const totalToday = missions?.length ?? 5;
  const progressDaily = Math.round((completedToday / Math.max(totalToday, 1)) * 100);

  return (
    <Screen>
      <Text style={styles.title}>SoloLife</Text>
      <Text style={styles.subtitle}>Sua rotina cria sua realidade.</Text>

      <ProgressCard
        level={progress?.level ?? 2}
        totalXp={progress?.totalXp ?? 78}
        nextLevelXp={progress?.nextLevelXp ?? 100}
        streak={progress?.streak ?? 5}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo do dia</Text>
          <Text style={styles.cardText}>
            {completedToday} de {totalToday} missoes concluidas hoje
          </Text>
          <Text style={styles.cardText}>Progresso diario: {progressDaily}%</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Missoes pendentes</Text>
          {pending.map((mission) => (
            <View key={mission.title} style={styles.row}>
              <Text style={styles.cardText}>{mission.title}</Text>
              <Text style={styles.xp}>+{mission.xp} XP</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.sm,
  },
  content: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  cardText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  xp: {
    color: colors.green,
    fontWeight: '700',
  },
});
