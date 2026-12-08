import { Pressable, StyleSheet, Text } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'soft' | 'danger';
  accessibilityLabel?: string;
  disabled?: boolean;
  grow?: boolean;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  accessibilityLabel,
  disabled = false,
  grow = false,
}: ButtonProps) {
  const theme = useTheme();
  const colors = {
    primary: { background: theme.primary, text: theme.onPrimary },
    soft: { background: theme.primarySoft, text: theme.text },
    danger: { background: 'transparent', text: theme.danger },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        grow && styles.grow,
        { backgroundColor: colors.background, opacity: pressed || disabled ? 0.6 : 1 },
      ]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grow: { flexGrow: 1 },
  label: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
});
