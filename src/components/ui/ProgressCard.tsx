import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { radii, spacing } from '../../theme/theme';

interface ProgressCardProps {
  level: number;
  totalXp: number;
  nextLevelXp: number;
  streak: number;
}

export function ProgressCard({ level, totalXp, nextLevelXp, streak }: ProgressCardProps) {
  const ratio = Math.min(totalXp / nextLevelXp, 1);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>Nivel {level}</Text>
        <Text style={styles.streak}>🔥 {streak} dias</Text>
      </View>

      <Text style={styles.xpText}>
        {totalXp} / {nextLevelXp} XP
      </Text>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  streak: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '600',
  },
  xpText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  track: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.bgSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.blue,
    borderRadius: 999,
  },
});