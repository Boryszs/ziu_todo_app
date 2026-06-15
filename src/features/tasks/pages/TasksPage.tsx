import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { AddTaskFab } from '../../../components/tasks/AddTaskFab'
import { TaskList } from '../../../components/tasks/TaskList'
import type { Task } from '../../../types/task.types'

interface TasksPageProps {
  tasks: Task[]
  onToggleTask: (id: string) => void
  onAddTaskClick: () => void
}

export function TasksPage({
  tasks,
  onToggleTask,
  onAddTaskClick,
}: TasksPageProps) {
  return (
    <Stack component="section" spacing={{ xs: 3, md: 4 }}>
      <Box>
        <Typography
          component="h1"
          variant="h4"
          gutterBottom
          sx={{ fontWeight: 700 }}
        >
          Lista zadań
        </Typography>
      </Box>

      <Box>
        <TaskList tasks={tasks} onToggleTask={onToggleTask} />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <AddTaskFab onClick={onAddTaskClick} />
        </Box>
      </Box>
    </Stack>
  )
}
