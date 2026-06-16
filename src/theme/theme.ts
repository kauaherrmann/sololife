import { DarkTheme, type Theme } from '@react-navigation/native';
import { colors } from './colors';

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
};

export const radii = {
  sm: 10,
  md: 14,
  lg: 20,
};

export const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.blue,
    background: colors.bgPrimary,
    card: colors.bgSecondary,
    border: colors.border,
    text: colors.textPrimary,
  },
};