import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';

export default function SettingsScreen() {
  return (
    <Screen title="Réglages">
      <EmptyState
        title="Bientôt disponible"
        description="Tu pourras régler ici ton objectif et tes rappels."
      />
    </Screen>
  );
}
