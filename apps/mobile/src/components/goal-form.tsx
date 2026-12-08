import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Spacing } from '@/constants/theme';
import { setGoal } from '@/db/hydration';
import { useTheme } from '@/hooks/use-theme';
import { formatMl, GOAL_LIMITS, parseAmount } from '@/lib/hydration';

export function GoalForm({ goalMl }: { goalMl: number }) {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [text, setText] = useState(String(goalMl));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function save() {
    const amountMl = parseAmount(text, GOAL_LIMITS);
    if (amountMl === null) {
      setError(`Indique un objectif entre ${formatMl(GOAL_LIMITS.min)} et ${formatMl(GOAL_LIMITS.max)}.`);
      return;
    }
    setError(null);
    try {
      await setGoal(db, amountMl);
      Keyboard.dismiss();
      setSaved(true);
    } catch (cause) {
      console.error(cause);
      Alert.alert('Enregistrement impossible', 'Ton objectif n’a pas changé. Réessaie.');
    }
  }

  return (
    <View style={styles.container}>
      <Field
        label="Objectif par jour (ml)"
        value={text}
        onChangeText={(value) => {
          setText(value);
          setSaved(false);
        }}
        maxLength={5}
        error={error}
      />
      <Text style={[styles.help, { color: theme.textSecondary }]}>
        S’applique dès aujourd’hui. Les jours passés gardent leur ancien objectif.
      </Text>
      <Button label="Enregistrer" onPress={() => void save()} />
      {saved ? (
        <Text accessibilityLiveRegion="polite" style={[styles.help, { color: theme.text }]}>
          Objectif enregistré.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.md },
  help: { fontSize: 16, lineHeight: 24 },
});
