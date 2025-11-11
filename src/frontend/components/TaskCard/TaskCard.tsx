import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description?: string;
    columnId: string;
    position: number;
  };
}

function TaskCard({ task }: TaskCardProps): React.ReactElement {
  return (
    <Card
      sx={{
        cursor: 'pointer',
        mb: 1,
        backgroundColor: '#ffffff',
        boxShadow: 1,
        '&:hover': {
          boxShadow: 3,
          transform: 'translateY(-2px)',
        },
        transition: 'all 0.2s ease-in-out',
        width: '100%',
      }}
    >
      <CardContent sx={{ pb: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
          {task.title}
        </Typography>
        {task.description && (
          <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.85rem' }}>
            {task.description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default TaskCard;
