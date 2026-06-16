import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components';
import { colors } from '@/theme/colors';
import { radii, spacing } from '@/theme/theme';
import type { Mission } from '@/types/domain';
import { useMissionsQuery } from '../hooks/useMissionsQuery';

const missions: Mission[] = [
  {
    id: '1',
    title: 'Academia',
    description: 'Treinar por 45 minutos',
    category: 'Saude',
    xp: 20,
    status: 'Pendente',
    frequency: 'Diaria',
  },
  {
    id: '2',
    title: 'Estudo focado',
    description: 'Estudar sem interrupcao por 1 hora',
    category: 'Estudos',
    xp: 15,
    status: 'Concluida',
    frequency: 'Diaria',
  },
  {
    id: '3',
    title: 'Journaling',
    description: 'Registrar 3 aprendizados do dia',
    category: 'DesenvolvimentoPessoal',
    xp: 10,
    status: 'Pendente',
    frequency: 'Diaria',
  },
];

export function MissionsScreen() {
  const { data } = useMissionsQuery();
  const source = data ?? missions;

  return (
    <Screen>
      <Text style={styles.title}>Missoes</Text>
      <Text style={styles.subtitle}>Crie, conclua e acumule XP todos os dias.</Text>

      <FlatList
        data={source}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.xp}>+{item.xp} XP</Text>
            </View>
            <Text style={styles.cardText}>{item.description}</Text>
            <Text style={styles.meta}>
              {item.category} • {item.frequency} • {item.status}
            </Text>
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
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  meta: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: '600',
  },
  xp: {
    color: colors.green,
    fontWeight: '700',
  },
});
