import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, Modal } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Screen } from '@/components/screen';
import { addDrink, deleteDrink, updateDrink, type Drink } from '@/db/hydration';
import { atTime, formatTime, maskTime, parseTime } from '@/lib/dates';
import { DRINK_LIMITS, parseAmount } from '@/lib/hydration';

type DrinkFormProps = {
  localDate: string;
  /** Prise à modifier, absente pour un ajout. */
  drink?: Drink;
  onClose: () => void;
};

export function DrinkForm({ localDate, drink, onClose }: DrinkFormProps) {
  const db = useSQLiteContext();
  const [initialTime] = useState(() => formatTime(drink ? new Date(drink.drunkAt) : new Date()));
  const [amount, setAmount] = useState(drink ? String(drink.amountMl) : '');
  const [time, setTime] = useState(initialTime);
  const [errors, setErrors] = useState<{ amount?: string; time?: string }>({});
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    try {
      await action();
      onClose();
    } catch (error) {
      console.error(error);
      setBusy(false);
      Alert.alert('Enregistrement impossible', 'Rien n’a été modifié. Réessaie.');
    }
  }

  function save() {
    const amountMl = parseAmount(amount, DRINK_LIMITS);
    const parsedTime = parseTime(time);
    // Heure inchangée : on garde l'instant exact, secondes comprises.
    const drunkAt =
      drink && time === initialTime
        ? new Date(drink.drunkAt)
        : parsedTime && atTime(localDate, parsedTime.hours, parsedTime.minutes);

    const nextErrors = {
      amount: amountMl === null ? 'Indique une quantité entre 1 et 3000 ml.' : undefined,
      time: !drunkAt
        ? 'Indique une heure valide, par exemple 14:30.'
        : drunkAt.getTime() > Date.now()
          ? 'Cette heure n’est pas encore passée.'
          : undefined,
    };
    setErrors(nextErrors);
    if (amountMl === null || !drunkAt || nextErrors.time) return;

    const input = { amountMl, drunkAt, localDate };
    void run(() => (drink ? updateDrink(db, drink.id, input) : addDrink(db, input)));
  }

  function confirmDelete(id: string) {
    Alert.alert('Supprimer cette prise ?', undefined, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => void run(() => deleteDrink(db, id)) },
    ]);
  }

  return (
    <Modal animationType="slide" onRequestClose={onClose}>
      <SafeAreaProvider>
        <Screen title={drink ? 'Modifier la prise' : 'Ajouter une prise'}>
          <Field
            label="Quantité (ml)"
            value={amount}
            onChangeText={setAmount}
            maxLength={4}
            placeholder="Par exemple 330"
            error={errors.amount}
            autoFocus={!drink}
          />
          <Field
            label="Heure"
            value={time}
            onChangeText={(text) => setTime(maskTime(text))}
            maxLength={5}
            placeholder="14:30"
            error={errors.time}
          />
          <Button label="Enregistrer" onPress={save} disabled={busy} />
          <Button label="Annuler" variant="soft" onPress={onClose} disabled={busy} />
          {drink ? (
            <Button
              label="Supprimer"
              variant="danger"
              onPress={() => confirmDelete(drink.id)}
              disabled={busy}
            />
          ) : null}
        </Screen>
      </SafeAreaProvider>
    </Modal>
  );
}
