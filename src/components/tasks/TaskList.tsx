import List from '@mui/material/List'

import type { Task } from '../../types/task.types'
import { EmptyTasksState } from './EmptyTasksState'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggleTask: (id: string) => void
}

export function TaskList({ tasks, onToggleTask }: TaskListProps) {
  if (tasks.length === 0) {
    return <EmptyTasksState />
  }

  return (
    <List
      aria-label="Lista zadań"
      disablePadding
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggleTask={onToggleTask} />
      ))}
    </List>
  )
}
