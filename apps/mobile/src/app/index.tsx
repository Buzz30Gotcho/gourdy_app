import { useSQLiteContext } from 'expo-sqlite';
import { Alert, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { DayProgress } from '@/components/day-progress';
import { DrinkList } from '@/components/drink-list';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { Spacing } from '@/constants/theme';
import { addDrink, getDay } from '@/db/hydration';
import { useHydration } from '@/hooks/use-hydration';
import { useToday } from '@/hooks/use-today';
import { toLocalDate } from '@/lib/dates';
import { formatMl, QUICK_AMOUNTS_ML, totalMl } from '@/lib/hydration';

export default function HomeScreen() {
  const db = useSQLiteContext();
  const { data: day, failed } = useHydration(getDay, useToday());

  async function quickAdd(amountMl: number) {
    const now = new Date();
    try {
      await addDrink(db, { amountMl, drunkAt: now, localDate: toLocalDate(now) });
    } catch (error) {
      console.error(error);
      Alert.alert('Ajout impossible', 'La prise n’a pas été enregistrée. Réessaie.');
    }
  }

  return (
    <Screen title="Aujourd’hui">
      {failed ? (
        <EmptyState
          title="Lecture impossible"
          description="Tes prises n’ont pas pu être lues. Ferme l’application puis rouvre-la."
        />
      ) : null}

      {day ? (
        <>
          <DayProgress total={totalMl(day.drinks)} goal={day.goalMl} />
          <View style={styles.row}>
            {QUICK_AMOUNTS_ML.map((amount) => (
              <Button
                key={amount}
                grow
                label={`+ ${formatMl(amount)}`}
                accessibilityLabel={`Ajouter ${amount} millilitres`}
                onPress={() => void quickAdd(amount)}
              />
            ))}
          </View>
          <DrinkList
            day={day}
            addLabel="Autre quantité"
            emptyText="Ajoute ton premier verre de la journée."
          />
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
});
