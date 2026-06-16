import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/theme';

const milestones = [
  { level: 1, unlock: 'Quarto simples' },
  { level: 10, unlock: 'Ambiente organizado' },
  { level: 25, unlock: 'Setup moderno' },
  { level: 50, unlock: 'Apartamento premium' },
  { level: 75, unlock: 'Escritorio proprio' },
  { level: 100, unlock: 'Vida ideal' },
];

export function EvolutionScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Evolucao</Text>
      <Text style={styles.subtitle}>Visualize sua jornada e o que sera desbloqueado.</Text>

      <FlatList
        data={milestones}
        keyExtractor={(item) => String(item.level)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.level}>Nivel {item.level}</Text>
            <Text style={styles.unlock}>{item.unlock}</Text>
          </View>
        )}
      />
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
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
    gap: 4,
  },
  level: {
    color: colors.purple,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  unlock: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
