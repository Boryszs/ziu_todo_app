import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import type { ReactNode } from 'react'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <Box
      component="main"
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        minHeight: { xs: 'calc(100svh - 56px)', sm: 'calc(100svh - 64px)' },
        overflowX: 'hidden',
      }}
    >
      <Container
        disableGutters
        maxWidth="lg"
        sx={{
          px: { xs: 2, md: 4 },
          py: { xs: 2, md: 4 },
        }}
      >
        {children}
      </Container>
    </Box>
  )
}
