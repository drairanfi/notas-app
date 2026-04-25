import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../theme/tokens';

type Variant = 'primary' | 'secondary' | 'success' | 'ghost';

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

export default function Button({ title, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        s.base,
        variantStyles[variant].container,
        pressed && !isDisabled && { opacity: 0.85, transform: [{ scale: 0.98 }] },
        isDisabled && { opacity: 0.5 },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles[variant].text.color} />
      ) : (
        <Text style={[s.text, variantStyles[variant].text]}>{title}</Text>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  },
  text: { fontSize: 15, fontWeight: '600' }
});

const variantStyles: Record<Variant, { container: ViewStyle; text: { color: string } }> = {
  primary:   { container: { backgroundColor: colors.primary }, text: { color: '#fff' } },
  secondary: { container: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderStrong }, text: { color: colors.text } },
  success:   { container: { backgroundColor: colors.success }, text: { color: '#fff' } },
  ghost:     { container: { backgroundColor: 'transparent' }, text: { color: colors.primary } }
};