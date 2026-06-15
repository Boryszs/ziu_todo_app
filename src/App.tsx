import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { useMemo, useState } from 'react'

import { AppHeader } from './components/layout/AppHeader'
import { AppLayout } from './components/layout/AppLayout'
import { TasksRoutes } from './features/tasks/TasksRoutes'
import { createAppTheme } from './theme/appTheme'
import type { ThemeMode } from './theme/appTheme'

function App() {
  const [mode, setMode] = useState<ThemeMode>('light')
  const theme = useMemo(() => createAppTheme(mode), [mode])

  const handleToggleMode = () => {
    setMode((currentMode) => (currentMode === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppHeader mode={mode} onToggleMode={handleToggleMode} />
      <AppLayout>
        <TasksRoutes />
      </AppLayout>
    </ThemeProvider>
  )
}

export default App
