import { EmptyState } from '@/components/empty-state';
import { GoalForm } from '@/components/goal-form';
import { Screen } from '@/components/screen';
import { getDay } from '@/db/hydration';
import { useHydration } from '@/hooks/use-hydration';
import { useToday } from '@/hooks/use-today';

export default function SettingsScreen() {
  const { data: day, failed } = useHydration(getDay, useToday());

  return (
    <Screen title="Réglages">
      {failed ? (
        <EmptyState
          title="Lecture impossible"
          description="Ton objectif n’a pas pu être lu. Ferme l’application puis rouvre-la."
        />
      ) : null}
      {day ? <GoalForm goalMl={day.goalMl} /> : null}
      <EmptyState title="Rappels" description="Tu pourras bientôt régler tes rappels ici." />
    </Screen>
  );
}
