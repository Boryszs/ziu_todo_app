import { createTheme } from '@mui/material/styles'

export type ThemeMode = 'light' | 'dark'

const lightPalette = {
  backgroundDefault: '#FFFFFF',
  backgroundPaper: '#F8FAFC',
  textPrimary: '#111827',
  textSecondary: '#374151',
  primaryMain: '#1E40AF',
  primaryDark: '#1E3A8A',
  errorMain: '#DC2626',
  successMain: '#047857',
  warningMain: '#A16207',
  divider: '#CBD5E1',
}

const darkPalette = {
  backgroundDefault: '#0F172A',
  backgroundPaper: '#1E293B',
  textPrimary: '#F9FAFB',
  textSecondary: '#CBD5E1',
  primaryMain: '#60A5FA',
  primaryLight: '#93C5FD',
  errorMain: '#F87171',
  successMain: '#34D399',
  warningMain: '#FBBF24',
  divider: '#475569',
}

export function createAppTheme(mode: ThemeMode) {
  const isLightMode = mode === 'light'

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLightMode
          ? lightPalette.primaryMain
          : darkPalette.primaryMain,
        dark: lightPalette.primaryDark,
        light: darkPalette.primaryLight,
        contrastText: isLightMode ? '#FFFFFF' : '#0F172A',
      },
      background: {
        default: isLightMode
          ? lightPalette.backgroundDefault
          : darkPalette.backgroundDefault,
        paper: isLightMode
          ? lightPalette.backgroundPaper
          : darkPalette.backgroundPaper,
      },
      text: {
        primary: isLightMode
          ? lightPalette.textPrimary
          : darkPalette.textPrimary,
        secondary: isLightMode
          ? lightPalette.textSecondary
          : darkPalette.textSecondary,
      },
      divider: isLightMode ? lightPalette.divider : darkPalette.divider,
      error: {
        main: isLightMode ? lightPalette.errorMain : darkPalette.errorMain,
        contrastText: isLightMode ? '#FFFFFF' : '#111827',
      },
      success: {
        main: isLightMode
          ? lightPalette.successMain
          : darkPalette.successMain,
        contrastText: isLightMode ? '#FFFFFF' : '#111827',
      },
      warning: {
        main: isLightMode
          ? lightPalette.warningMain
          : darkPalette.warningMain,
        contrastText: isLightMode ? '#FFFFFF' : '#111827',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':focus-visible': {
            outline: `3px solid ${
              isLightMode ? lightPalette.primaryDark : darkPalette.primaryLight
            }`,
            outlineOffset: '3px',
          },
          body: {
            minWidth: '320px',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  })
}
