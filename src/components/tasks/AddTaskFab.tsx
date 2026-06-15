import AddIcon from '@mui/icons-material/Add'
import Fab from '@mui/material/Fab'

interface AddTaskFabProps {
  onClick: () => void
}

export function AddTaskFab({ onClick }: AddTaskFabProps) {
  return (
    <Fab
      aria-label="Dodaj zadanie"
      color="primary"
      onClick={onClick}
      type="button"
    >
      <AddIcon aria-hidden="true" />
    </Fab>
  )
}
