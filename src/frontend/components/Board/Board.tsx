import React from 'react';
import { useQuery, gql } from '@apollo/client';
import { Grid, CircularProgress, Alert, Box } from '@mui/material';
import Column from '../Column/Column';

const GET_BOARD = gql`
  query GetBoard($id: ID!) {
    board(id: $id) {
      id
      name
      description
      columns {
        id
        name
        position
        tasks {
          id
          title
          description
          columnId
          position
        }
      }
    }
  }
`;

interface Task {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  position: number;
}

interface Column {
  id: string;
  name: string;
  position: number;
  tasks: Task[];
}

interface BoardData {
  id: string;
  name: string;
  description?: string;
  columns: Column[];
}

function Board(): React.ReactElement {
  const { loading, error, data } = useQuery<{ board: BoardData }>(GET_BOARD, {
    variables: { id: '1' }, // Default board ID
  });

  if (loading) {
    return (
      <Box
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '600px' }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">Error loading board: {error.message}</Alert>;
  }

  if (!data?.board) {
    return <Alert severity="warning">Board not found</Alert>;
  }

  const board = data.board;
  const columns = board.columns.sort((a, b) => a.position - b.position);

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {columns.map((column) => (
          <Grid item xs={12} sm={6} md={4} key={column.id}>
            <Column column={column} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Board;
