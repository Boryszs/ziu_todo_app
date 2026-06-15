import Typography from '@mui/material/Typography'

interface TaskTitleProps {
  title: string
  completed: boolean
}

export function TaskTitle({ title, completed }: TaskTitleProps) {
  return (
    <Typography
      component="h3"
      variant="subtitle1"
      sx={{
        color: completed ? 'text.secondary' : 'text.primary',
        fontWeight: 600,
        overflowWrap: 'anywhere',
        textDecoration: completed ? 'line-through' : 'none',
      }}
    >
      {title}
    </Typography>
  )
}
