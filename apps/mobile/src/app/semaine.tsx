import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';

export default function WeekScreen() {
  return (
    <Screen title="Ma semaine">
      <EmptyState
        title="Pas encore de données"
        description="Ton bilan de la semaine s’affichera ici."
      />
    </Screen>
  );
}
