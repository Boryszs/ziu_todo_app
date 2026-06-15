import Typography from '@mui/material/Typography'

interface TaskDateProps {
  dueDate: string
}

export function TaskDate({ dueDate }: TaskDateProps) {
  return (
    <Typography variant="body2" color="text.secondary">
      Termin: {dueDate}
    </Typography>
  )
}
