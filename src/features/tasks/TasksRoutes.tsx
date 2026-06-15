import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'

import type { Task } from '../../types/task.types'
import { NewTaskPage } from './pages/NewTaskPage'
import { TaskDetailsPage } from './pages/TaskDetailsPage'
import { TasksPage } from './pages/TasksPage'

const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Przygotować strukturę komponentów React',
    completed: false,
    priority: 'high',
    dueDate: '2026-01-20',
  },
  {
    id: 'task-2',
    title: 'Opisać propsy i typy TypeScript',
    completed: true,
    priority: 'medium',
    dueDate: '2026-01-22',
  },
  {
    id: 'task-3',
    title: 'Sprawdzić dostępność checkboxów',
    completed: false,
    priority: 'low',
    dueDate: '2026-01-25',
  },
]

export function TasksRoutes() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const navigate = useNavigate()

  const handleToggleTask = (id: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleAddTaskClick = () => {
    navigate('/tasks/new')
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <TasksPage
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTaskClick={handleAddTaskClick}
          />
        }
      />
      <Route
        path="/tasks"
        element={
          <TasksPage
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTaskClick={handleAddTaskClick}
          />
        }
      />
      <Route path="/tasks/new" element={<NewTaskPage />} />
      <Route path="/tasks/:id" element={<TaskDetailsPage />} />
    </Routes>
  )
}
