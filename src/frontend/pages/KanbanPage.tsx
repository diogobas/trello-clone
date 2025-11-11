import React from 'react'
import { Box, Typography, CircularProgress, Alert } from '@mui/material'

function KanbanPage(): React.ReactElement {
  return React.createElement(
    Box,
    { sx: { py: 4 } },
    React.createElement(Typography, { variant: 'h1', gutterBottom: true }, 'Kanban Board'),
    React.createElement(
      Box,
      { sx: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' } },
      React.createElement(
        React.Fragment,
        null,
        React.createElement(CircularProgress, null),
        React.createElement(Typography, { sx: { ml: 2 } }, 'Loading board...')
      )
    )
  )
}

export default KanbanPage
