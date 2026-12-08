import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';

export default function HomeScreen() {
  return (
    <Screen title="Aujourd’hui">
      <EmptyState
        title="Aucune prise d’eau"
        description="Tu pourras bientôt noter ici ce que tu bois et suivre ton objectif du jour."
      />
    </Screen>
  );
}
