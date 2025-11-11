import React from 'react';
import { Card, CardHeader, Box, List, ListItem } from '@mui/material';
import TaskCard from '../TaskCard/TaskCard';

interface Task {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  position: number;
}

interface ColumnProps {
  column: {
    id: string;
    name: string;
    position: number;
    tasks: Task[];
  };
}

function Column({ column }: ColumnProps): React.ReactElement {
  const tasks = column.tasks.sort((a, b) => a.position - b.position);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f5f5f5',
      }}
    >
      <CardHeader
        title={column.name}
        subheader={`${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
        sx={{
          backgroundColor: '#e0e0e0',
          py: 1.5,
        }}
      />
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 1,
        }}
      >
        <List sx={{ p: 0 }}>
          {tasks.map((task) => (
            <ListItem key={task.id} sx={{ p: 0.5 }}>
              <TaskCard task={task} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Card>
  );
}

export default Column;
