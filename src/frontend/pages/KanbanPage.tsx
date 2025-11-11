import React from 'react';
import { Box, Typography } from '@mui/material';
import Board from '../components/Board/Board';

function KanbanPage(): React.ReactElement {
  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h1" gutterBottom>
        Kanban Board
      </Typography>
      <Board />
    </Box>
  );
}

export default KanbanPage;
