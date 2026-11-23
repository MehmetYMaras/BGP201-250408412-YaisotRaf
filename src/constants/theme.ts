import { DarkTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';

export const COLORS = {
  background: '#101319',
  surface: '#1b222d',
  border: '#384457',
  text: '#f4f7fc',
  muted: '#b3bed1',
  accent: '#9ce5c1',
  onAccent: '#10231c',
  danger: '#ff9d9d',
};

export const NAV_THEME = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.text,
    border: COLORS.border,
    primary: COLORS.accent,
  },
};

export const ui = StyleSheet.create({
  page: { padding: 20, gap: 16 },
  group: { gap: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  title: { color: COLORS.text, fontSize: 30, fontWeight: '700' },
  text: { color: COLORS.text, fontSize: 16 },
  muted: { color: COLORS.muted, fontSize: 14 },
  card: { backgroundColor: COLORS.surface, padding: 16, borderRadius: 14, gap: 8 },
  button: { backgroundColor: COLORS.accent, padding: 14, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: COLORS.onAccent, fontSize: 16, fontWeight: '700' },
  option: { borderColor: COLORS.border, borderWidth: 1, borderRadius: 10, padding: 10 },
  input: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, padding: 12, borderRadius: 10 },
  error: { color: COLORS.danger },
});
