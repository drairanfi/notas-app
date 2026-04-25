export const colors = {
  // Primarios
  primary: '#4F46E5',        // indigo-600
  primaryDark: '#4338CA',    // indigo-700
  primarySoft: '#EEF2FF',    // indigo-50

  // Estados
  success: '#10B981',
  successSoft: '#D1FAE5',
  danger: '#EF4444',
  dangerSoft: '#FEE2E2',
  warning: '#F59E0B',
  warningSoft: '#FEF3C7',

  // Neutros
  bg: '#F8FAFC',             // slate-50
  surface: '#FFFFFF',
  border: '#E2E8F0',         // slate-200
  borderStrong: '#CBD5E1',   // slate-300
  text: '#0F172A',           // slate-900
  textMuted: '#64748B',      // slate-500
  textSubtle: '#94A3B8',     // slate-400
  disabled: '#E5E7EB'
};

export const spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28
};

export const radius = {
  sm: 6, md: 10, lg: 14, xl: 20, pill: 999
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 20, fontWeight: '700' as const, color: colors.text },
  label: { fontSize: 13, fontWeight: '600' as const, color: colors.textMuted, textTransform: 'uppercase' as const, letterSpacing: 0.5 },
  body: { fontSize: 15, color: colors.text },
  small: { fontSize: 12, color: colors.textMuted }
};

export const shadow = {
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  }
};