import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

function KanbanPage(): React.ReactElement {
  React.useEffect(() => {
    console.log('KanbanPage component mounted');
  }, []);

  return (
    <Box sx={{ py: 4 }}>
      <Typography variant="h1" gutterBottom>
        Kanban Board
      </Typography>
      <Box
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}
      >
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading board...</Typography>
      </Box>
    </Box>
  );
}

export default KanbanPage;
