import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

import { ThemeModeToggle } from './ThemeModeToggle'
import type { ThemeMode } from '../../theme/appTheme'

interface AppHeaderProps {
  mode: ThemeMode
  onToggleMode: () => void
}

export function AppHeader({ mode, onToggleMode }: AppHeaderProps) {
  return (
    <AppBar
      component="header"
      elevation={0}
      position="sticky"
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="md">
        <Toolbar
          disableGutters
          sx={{
            gap: { xs: 1, md: 2 },
            minHeight: { xs: 56, sm: 64 },
            px: { xs: 2, md: 4 },
            py: { xs: 1, md: 1.5 },
          }}
        >
          <Typography
            component="p"
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              minWidth: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            TaskFlow
          </Typography>

          <Box sx={{ flexShrink: 0 }}>
            <ThemeModeToggle mode={mode} onToggleMode={onToggleMode} />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
