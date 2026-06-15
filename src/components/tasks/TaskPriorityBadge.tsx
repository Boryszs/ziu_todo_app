import Chip from '@mui/material/Chip'

import type { TaskPriority } from '../../types/task.types'

const priorityLabels: Record<TaskPriority, string> = {
  low: 'Niski',
  medium: 'Średni',
  high: 'Wysoki',
}

const priorityColors: Record<
  TaskPriority,
  'success' | 'warning' | 'error'
> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
}

interface TaskPriorityBadgeProps {
  priority: TaskPriority
}

export function TaskPriorityBadge({ priority }: TaskPriorityBadgeProps) {
  const label = priorityLabels[priority]

  return (
    <Chip
      aria-label={`Priorytet: ${label}`}
      color={priorityColors[priority]}
      label={label}
      size="small"
      sx={{
        fontWeight: 600,
      }}
      variant="filled"
    />
  )
}
