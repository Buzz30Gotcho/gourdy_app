import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  maxLength: number;
  error?: string | null;
  placeholder?: string;
  autoFocus?: boolean;
};

export function Field({ label, error, ...input }: FieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <TextInput
        {...input}
        accessibilityLabel={label}
        keyboardType="number-pad"
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.surface,
            borderColor: error ? theme.danger : theme.border,
          },
        ]}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={[styles.error, { color: theme.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.sm },
  label: { fontSize: 16, fontWeight: '600' },
  input: { minHeight: 52, paddingHorizontal: Spacing.md, borderWidth: 1, borderRadius: Radius.md, fontSize: 18 },
  error: { fontSize: 14 },
});
