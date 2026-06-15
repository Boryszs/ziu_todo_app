import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'

import type { Task } from '../../types/task.types'
import { TaskCheckbox } from './TaskCheckbox'
import { TaskDate } from './TaskDate'
import { TaskPriorityBadge } from './TaskPriorityBadge'
import { TaskTitle } from './TaskTitle'

interface TaskItemProps {
  task: Task
  onToggleTask: (id: string) => void
}

export function TaskItem({ task, onToggleTask }: TaskItemProps) {
  return (
    <Paper
      component="li"
      variant="outlined"
      sx={{
        backgroundColor: 'background.paper',
        borderColor: 'divider',
        borderRadius: 2,
        listStyle: 'none',
        p: { xs: 1.5, sm: 2 },
        transition: 'border-color 160ms ease, box-shadow 160ms ease',
        '&:focus-within': {
          borderColor: 'primary.main',
          boxShadow: 2,
        },
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1.5, sm: 2 }}
        sx={{ alignItems: { xs: 'stretch', sm: 'center' } }}
      >
        <TaskCheckbox
          checked={task.completed}
          onToggle={() => onToggleTask(task.id)}
        />

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <TaskTitle title={task.title} completed={task.completed} />
          <TaskDate dueDate={task.dueDate} />
        </Box>

        <Box sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}>
          <TaskPriorityBadge priority={task.priority} />
        </Box>
      </Stack>
    </Paper>
  )
}
