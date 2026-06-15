import Checkbox from '@mui/material/Checkbox'

interface TaskCheckboxProps {
  checked: boolean
  onToggle: () => void
}

export function TaskCheckbox({ checked, onToggle }: TaskCheckboxProps) {
  return (
    <Checkbox
      checked={checked}
      onChange={onToggle}
      slotProps={{
        input: {
          'aria-label': 'Oznacz zadanie jako ukończone',
        },
      }}
      sx={{
        alignSelf: { xs: 'flex-start', sm: 'center' },
        color: 'primary.main',
        '&.Mui-checked': {
          color: 'primary.main',
        },
        '&.Mui-focusVisible': {
          outline: '3px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    />
  )
}
