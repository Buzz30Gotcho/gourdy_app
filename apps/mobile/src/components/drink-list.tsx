import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { DrinkForm } from '@/components/drink-form';
import { EmptyState } from '@/components/empty-state';
import { Radius, Spacing } from '@/constants/theme';
import type { Day, Drink } from '@/db/hydration';
import { useTheme } from '@/hooks/use-theme';
import { formatTime } from '@/lib/dates';
import { formatMl } from '@/lib/hydration';

type DrinkListProps = { day: Day; addLabel: string; emptyText: string };

/** Prises d'un jour, avec ajout, modification et suppression. */
export function DrinkList({ day, addLabel, emptyText }: DrinkListProps) {
  const theme = useTheme();
  const [form, setForm] = useState<{ localDate: string; drink?: Drink } | null>(null);

  return (
    <View style={styles.container}>
      <Button variant="soft" label={addLabel} onPress={() => setForm({ localDate: day.localDate })} />

      {day.drinks.length === 0 ? <EmptyState title="Aucune prise d’eau" description={emptyText} /> : null}

      {day.drinks.map((drink) => {
        const time = formatTime(new Date(drink.drunkAt));
        return (
          <Pressable
            key={drink.id}
            accessibilityRole="button"
            accessibilityLabel={`${drink.amountMl} millilitres à ${time}, modifier`}
            onPress={() => setForm({ localDate: drink.localDate, drink })}
            style={({ pressed }) => [
              styles.drink,
              { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.6 : 1 },
            ]}>
            <View>
              <Text style={[styles.amount, { color: theme.text }]}>{formatMl(drink.amountMl)}</Text>
              <Text style={[styles.detail, { color: theme.textSecondary }]}>{time}</Text>
            </View>
            <Text style={[styles.detail, { color: theme.primary }]}>Modifier</Text>
          </Pressable>
        );
      })}

      {form ? <DrinkForm {...form} onClose={() => setForm(null)} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm },
  drink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  amount: { fontSize: 18, fontWeight: '600' },
  detail: { fontSize: 16 },
});
