import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';

export default function BottleScreen() {
  return (
    <Screen title="Ma gourde">
      <EmptyState
        title="Aucune gourde associée"
        description="L’association d’une gourde arrivera bientôt."
      />
    </Screen>
  );
}
