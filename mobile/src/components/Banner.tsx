import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/tokens';

type Tipo = 'ok' | 'err' | 'info';

const stylesByType = {
  ok:   { bg: colors.successSoft, color: '#065F46', icon: 'checkmark-circle' as const },
  err:  { bg: colors.dangerSoft,  color: '#991B1B', icon: 'alert-circle' as const },
  info: { bg: colors.warningSoft, color: '#92400E', icon: 'information-circle' as const }
};

export default function Banner({ tipo, texto }: { tipo: Tipo; texto: string }) {
  const conf = stylesByType[tipo];
  return (
    <View style={[s.wrap, { backgroundColor: conf.bg }]}>
      <Ionicons name={conf.icon} size={18} color={conf.color} />
      <Text style={[s.text, { color: conf.color }]}>{texto}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md
  },
  text: { flex: 1, fontSize: 14, fontWeight: '500' }
});