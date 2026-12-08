import { StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatMl, progressPercent } from '@/lib/hydration';

export function DayProgress({ total, goal }: { total: number; goal: number }) {
  const theme = useTheme();
  const percent = progressPercent(total, goal);
  const filled = Math.min(percent, 100);

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Text style={[styles.total, { color: theme.text }]}>{formatMl(total)}</Text>
      <Text style={[styles.detail, { color: theme.textSecondary }]}>
        sur {formatMl(goal)}, soit {percent} %
      </Text>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Progression vers l’objectif"
        accessibilityValue={{ min: 0, max: 100, now: filled }}
        style={[styles.track, { backgroundColor: theme.primarySoft }]}>
        <View style={[styles.fill, { width: `${filled}%`, backgroundColor: theme.primary }]} />
      </View>
      {total >= goal ? (
        <Text style={[styles.detail, { color: theme.text }]}>Objectif atteint, bravo !</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.lg, gap: Spacing.sm, borderRadius: Radius.lg, borderWidth: 1 },
  total: { fontSize: 40, fontWeight: '700' },
  detail: { fontSize: 16 },
  track: { height: 14, borderRadius: 7, overflow: 'hidden', marginTop: Spacing.sm },
  fill: { height: '100%', borderRadius: 7 },
});
