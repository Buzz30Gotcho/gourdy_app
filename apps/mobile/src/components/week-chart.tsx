import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import type { Day } from '@/db/hydration';
import { useTheme } from '@/hooks/use-theme';
import { formatWeekday } from '@/lib/dates';
import { totalMl } from '@/lib/hydration';

const PLOT_HEIGHT = 160;

type WeekChartProps = {
  days: Day[];
  today: string;
  selected: string;
  onSelect: (localDate: string) => void;
};

export function WeekChart({ days, today, selected, onSelect }: WeekChartProps) {
  const theme = useTheme();
  // Un peu de marge au-dessus de la plus haute valeur.
  const scale = Math.max(...days.map((day) => Math.max(totalMl(day.drinks), day.goalMl))) * 1.1;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.columns}>
        {days.map((day) => {
          const total = totalMl(day.drinks);
          const isFuture = day.localDate > today;
          const isSelected = day.localDate === selected;
          const reached = !isFuture && total >= day.goalMl;
          const weekday = formatWeekday(day.localDate);

          return (
            <Pressable
              key={day.localDate}
              accessibilityRole="button"
              accessibilityLabel={
                isFuture
                  ? `${weekday}, à venir`
                  : `${weekday}, ${total} millilitres sur ${day.goalMl}${reached ? ', objectif atteint' : ''}`
              }
              accessibilityState={{ selected: isSelected, disabled: isFuture }}
              disabled={isFuture}
              onPress={() => onSelect(day.localDate)}
              style={styles.column}>
              <Text style={[styles.check, { color: theme.text }]}>{reached ? '✓' : ' '}</Text>
              <View style={[styles.plot, { borderBottomColor: theme.border }]}>
                {total > 0 ? (
                  <View
                    style={[
                      styles.bar,
                      { height: Math.max((total / scale) * PLOT_HEIGHT, 2), backgroundColor: theme.primary },
                    ]}
                  />
                ) : null}
                <View
                  style={[
                    styles.goal,
                    { bottom: (day.goalMl / scale) * PLOT_HEIGHT, backgroundColor: theme.textSecondary },
                  ]}
                />
              </View>
              <View style={[styles.day, isSelected && { backgroundColor: theme.primarySoft }]}>
                <Text
                  maxFontSizeMultiplier={1.3}
                  style={[
                    styles.dayLabel,
                    { color: isSelected ? theme.text : theme.textSecondary },
                    isSelected && styles.selectedLabel,
                  ]}>
                  {weekday.slice(0, 3)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legend}>
        <View style={[styles.legendLine, { backgroundColor: theme.textSecondary }]} />
        <Text style={[styles.legendText, { color: theme.textSecondary }]}>Objectif du jour</Text>
        <Text style={[styles.legendText, { color: theme.textSecondary }]}>✓ Atteint</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.md, gap: Spacing.md, borderRadius: Radius.lg, borderWidth: 1 },
  columns: { flexDirection: 'row' },
  column: { flex: 1, alignItems: 'stretch' },
  check: { fontSize: 16, lineHeight: 22, fontWeight: '700', textAlign: 'center' },
  plot: { height: PLOT_HEIGHT, justifyContent: 'flex-end', alignItems: 'center', borderBottomWidth: 1 },
  bar: { width: 20, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  goal: { position: 'absolute', left: 0, right: 0, height: 2 },
  day: { marginTop: Spacing.sm, marginHorizontal: 2, paddingVertical: Spacing.sm, borderRadius: Radius.md },
  dayLabel: { fontSize: 14, textAlign: 'center' },
  selectedLabel: { fontWeight: '700' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.sm },
  legendLine: { width: 20, height: 2 },
  legendText: { fontSize: 14, marginRight: Spacing.sm },
});
