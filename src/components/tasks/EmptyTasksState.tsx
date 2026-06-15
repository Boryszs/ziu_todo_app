import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

export function EmptyTasksState() {
  return (
    <Paper
      variant="outlined"
      sx={{
        backgroundColor: 'background.paper',
        borderColor: 'divider',
        borderRadius: 2,
        p: { xs: 2, sm: 3 },
        textAlign: 'center',
      }}
    >
      <Typography color="text.secondary">Brak zadań do wyświetlenia</Typography>
    </Paper>
  )
}
