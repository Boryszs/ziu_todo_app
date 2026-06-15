import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'

export function NewTaskPage() {
  return (
    <Stack component="section" spacing={3}>
      <Stack spacing={1}>
        <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
          Dodaj zadanie
        </Typography>
        <Typography color="text.secondary">
          Tutaj pojawi się formularz dodawania zadania.
        </Typography>
      </Stack>

      <Paper
        variant="outlined"
        sx={{
          bgcolor: 'background.paper',
          borderColor: 'divider',
          borderRadius: 2,
          p: { xs: 2, md: 3 },
        }}
      >
        <Typography color="text.secondary">
          Formularz nie został jeszcze dodany, więc ten ekran pełni rolę
          miejsca docelowego dla przycisku dodawania.
        </Typography>
      </Paper>

      <Button
        component={RouterLink}
        startIcon={<ArrowBackIcon />}
        to="/tasks"
        variant="outlined"
        sx={{ alignSelf: 'flex-start' }}
      >
        Wróć do listy
      </Button>
    </Stack>
  )
}
