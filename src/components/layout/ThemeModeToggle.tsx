import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

import type { ThemeMode } from '../../theme/appTheme'

interface ThemeModeToggleProps {
  mode: ThemeMode
  onToggleMode: () => void
}

export function ThemeModeToggle({
  mode,
  onToggleMode,
}: ThemeModeToggleProps) {
  const isDarkMode = mode === 'dark'
  const label = isDarkMode ? 'Tryb jasny' : 'Tryb ciemny'
  const ariaLabel = isDarkMode
    ? 'Przełącz na tryb jasny'
    : 'Przełącz na tryb ciemny'

  return (
    <Box
      sx={{
        alignItems: 'center',
        display: 'flex',
        flexShrink: 0,
        gap: { xs: 0.75, md: 1 },
        minWidth: 0,
      }}
    >
      <Typography
        component="span"
        sx={{
          color: 'text.primary',
          fontSize: { xs: '0.875rem', md: '1rem' },
          fontWeight: 600,
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </Typography>

      <Tooltip title={ariaLabel}>
        <IconButton
          aria-label={ariaLabel}
          aria-pressed={isDarkMode}
          color="primary"
          onClick={onToggleMode}
          size="small"
          type="button"
          sx={{
            border: 1,
            borderColor: 'divider',
            flexShrink: 0,
            minHeight: 40,
            minWidth: 40,
            '&.Mui-focusVisible': {
              outline: '3px solid',
              outlineColor: 'primary.main',
              outlineOffset: 3,
            },
          }}
        >
          {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  )
}
