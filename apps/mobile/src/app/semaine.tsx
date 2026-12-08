import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DayProgress } from '@/components/day-progress';
import { DrinkList } from '@/components/drink-list';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { WeekChart } from '@/components/week-chart';
import { WeekSummary } from '@/components/week-summary';
import { Spacing } from '@/constants/theme';
import { getWeek } from '@/db/hydration';
import { useHydration } from '@/hooks/use-hydration';
import { useTheme } from '@/hooks/use-theme';
import { useToday } from '@/hooks/use-today';
import { addDays, formatDay, formatWeek, startOfWeek } from '@/lib/dates';
import { totalMl } from '@/lib/hydration';

export default function WeekScreen() {
  const theme = useTheme();
  const today = useToday();
  // null : on suit le jour actuel, même après minuit.
  const [pastDate, setPastDate] = useState<string | null>(null);

  const selected = pastDate ?? today;
  const monday = startOfWeek(selected);
  const { data: days, failed } = useHydration(getWeek, monday);
  const day = days?.find((item) => item.localDate === selected);

  const select = (localDate: string) => setPastDate(localDate >= today ? null : localDate);

  return (
    <Screen title="Ma semaine">
      <Text accessibilityLiveRegion="polite" style={[styles.week, { color: theme.text }]}>
        {formatWeek(monday, today)}
      </Text>
      <View style={styles.row}>
        {/* On arrive sur le dimanche de la semaine choisie, ou sur aujourd'hui. */}
        <Button grow variant="soft" label="‹ Précédente" accessibilityLabel="Semaine précédente" onPress={() => select(addDays(monday, -1))} />
        <Button
          grow
          variant="soft"
          label="Suivante ›"
          accessibilityLabel="Semaine suivante"
          disabled={monday === startOfWeek(today)}
          onPress={() => select(addDays(monday, 13))}
        />
      </View>

      {failed ? (
        <EmptyState
          title="Lecture impossible"
          description="Ta semaine n’a pas pu être lue. Ferme l’application puis rouvre-la."
        />
      ) : null}

      {days && day ? (
        <>
          <WeekChart days={days} today={today} selected={selected} onSelect={select} />
          <WeekSummary days={days} today={today} />
          <Text accessibilityRole="header" style={[styles.day, { color: theme.text }]}>
            {formatDay(selected, today)}
          </Text>
          <DayProgress total={totalMl(day.drinks)} goal={day.goalMl} />
          <DrinkList day={day} addLabel="Ajouter une prise" emptyText="Rien n’a été noté ce jour-là." />
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  week: { fontSize: 18, fontWeight: '600' },
  row: { flexDirection: 'row', gap: Spacing.sm },
  day: { fontSize: 22, fontWeight: '700' },
});
