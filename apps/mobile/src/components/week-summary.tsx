import { StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import type { Day } from '@/db/hydration';
import { useTheme } from '@/hooks/use-theme';
import { formatMl, weekStats } from '@/lib/hydration';

export function WeekSummary({ days, today }: { days: Day[]; today: string }) {
  const theme = useTheme();
  const stats = weekStats(days, today);
  const items = [
    { label: 'Total', value: formatMl(stats.total) },
    { label: 'Moyenne par jour', value: formatMl(stats.average) },
    { label: 'Objectif atteint', value: `${stats.reached} jour${stats.reached > 1 ? 's' : ''} sur ${stats.elapsed}` },
  ];

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {items.map((item) => (
        <View key={item.label} accessible style={styles.row}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>{item.label}</Text>
          <Text style={[styles.value, { color: theme.text }]}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.md, gap: Spacing.sm, borderRadius: Radius.lg, borderWidth: 1 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: Spacing.md },
  label: { fontSize: 16 },
  value: { fontSize: 16, fontWeight: '600' },
});
