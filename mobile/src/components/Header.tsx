import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={s.wrap}>
      <Text style={typography.h1}>{title}</Text>
      {subtitle && <Text style={s.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  subtitle: { color: colors.textMuted, marginTop: 4, fontSize: 14 }
});