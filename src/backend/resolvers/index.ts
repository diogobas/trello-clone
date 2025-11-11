import { Database } from 'sqlite';

export function createResolvers(db: Database) {
  return {
    Query: {
      board: async (_parent: unknown, { id }: { id: string }) => {
        if (!id) throw new Error('Board ID is required');

        const board = await db.get('SELECT * FROM boards WHERE id = ?', [id]);
        if (!board) throw new Error(`Board not found: ${id}`);

        const columns = await db.all('SELECT * FROM columns WHERE board_id = ? ORDER BY position', [
          id,
        ]);

        // Fetch tasks for each column
        const columnsWithTasks = await Promise.all(
          columns.map(async (column) => ({
            ...column,
            tasks: await db.all('SELECT * FROM tasks WHERE column_id = ? ORDER BY position', [
              column.id,
            ]),
          }))
        );

        return {
          ...board,
          columns: columnsWithTasks,
        };
      },

      columns: async (_parent: unknown, { boardId }: { boardId: string }) => {
        if (!boardId) throw new Error('Board ID is required');

        return db.all('SELECT * FROM columns WHERE board_id = ? ORDER BY position', [boardId]);
      },

      columnTasks: async (
        _parent: unknown,
        { columnId, first, after }: { columnId: string; first?: number; after?: string }
      ) => {
        if (!columnId) throw new Error('Column ID is required');

        const limit = first || 10;
        const offset = after ? parseInt(after, 10) : 0;

        const tasks = await db.all(
          'SELECT * FROM tasks WHERE column_id = ? ORDER BY position LIMIT ? OFFSET ?',
          [columnId, limit + 1, offset]
        );

        const hasNextPage = tasks.length > limit;
        const edges = tasks.slice(0, limit).map((task, index) => ({
          node: task,
          cursor: String(offset + index),
        }));

        return {
          edges,
          pageInfo: {
            hasNextPage,
            hasPreviousPage: offset > 0,
            startCursor: edges.length > 0 ? edges[0].cursor : null,
            endCursor: edges.length > 0 ? edges[edges.length - 1].cursor : null,
          },
        };
      },

      task: async (_parent: unknown, { id }: { id: string }) => {
        if (!id) throw new Error('Task ID is required');

        const task = await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
        if (!task) throw new Error(`Task not found: ${id}`);

        return task;
      },

      me: async () => {
        // Return default user for MVP (no authentication)
        return db.get('SELECT * FROM users WHERE id = ?', ['user-default']);
      },

      health: () => 'OK',
    },

    Mutation: {
      createTask: async (_parent: unknown, { _input }: { _input: unknown }) => {
        // Placeholder - will be implemented in T047-T049
        void _input;
        return { task: null, errors: [] };
      },

      updateTask: async (_parent: unknown, { _input }: { _input: unknown }) => {
        // Placeholder - will be implemented in T079-T080
        void _input;
        return { task: null, errors: [] };
      },

      deleteTask: async (_parent: unknown, { _id }: { _id: string }) => {
        // Placeholder - will be implemented in T092-T093
        void _id;
        return { success: false, errors: [] };
      },

      moveTask: async (_parent: unknown, { _input }: { _input: unknown }) => {
        // Placeholder - will be implemented in T063-T065
        void _input;
        return { task: null, errors: [] };
      },

      reorderTask: async (_parent: unknown, { _input }: { _input: unknown }) => {
        // Placeholder - will be implemented in T103-T104
        void _input;
        return { task: null, errors: [] };
      },
    },
  };
}
