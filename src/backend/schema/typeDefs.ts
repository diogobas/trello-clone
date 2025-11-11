import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Query {
    board(id: String!): Board
    columns(boardId: String!): [Column!]!
    columnTasks(columnId: String!, first: Int, after: String): TaskConnection!
    task(id: String!): Task
    me: User
    health: String!
  }

  type Mutation {
    createTask(input: CreateTaskInput!): CreateTaskPayload!
    updateTask(input: UpdateTaskInput!): UpdateTaskPayload!
    deleteTask(id: String!): DeleteTaskPayload!
    moveTask(input: MoveTaskInput!): MoveTaskPayload!
    reorderTask(input: ReorderTaskInput!): ReorderTaskPayload!
  }

  type Board {
    id: String!
    name: String!
    description: String
    createdBy: String!
    createdAt: String!
    updatedAt: String!
    columns: [Column!]!
  }

  type Column {
    id: String!
    boardId: String!
    name: ColumnName!
    position: Int!
    createdAt: String!
    updatedAt: String!
    tasks: [Task!]!
  }

  type Task {
    id: String!
    columnId: String!
    title: String!
    description: String
    position: Float!
    createdAt: String!
    updatedAt: String!
  }

  type TaskConnection {
    edges: [TaskEdge!]!
    pageInfo: PageInfo!
  }

  type TaskEdge {
    node: Task!
    cursor: String!
  }

  type PageInfo {
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
    startCursor: String
    endCursor: String
  }

  type User {
    id: String!
    username: String!
    role: UserRole!
    createdAt: String!
    updatedAt: String!
  }

  enum ColumnName {
    TODO
    IN_PROGRESS
    DONE
  }

  enum UserRole {
    ADMIN
    USER
    VIEWER
  }

  enum ErrorCode {
    VALIDATION_ERROR
    NOT_FOUND
    CONFLICT
    INTERNAL_ERROR
    UNAUTHORIZED
  }

  # Types
  type User {
    id: ID!
    username: String!
    role: UserRole!
    created_at: String!
    updated_at: String!
  }

  type Board {
    id: ID!
    name: String!
    description: String
    created_by: ID!
    created_at: String!
    updated_at: String!
    columns: [Column!]!
  }

  type Column {
    id: ID!
    board_id: ID!
    name: ColumnName!
    position: Int!
    created_at: String!
    updated_at: String!
    tasks: [Task!]!
  }

  type Task {
    id: ID!
    column_id: ID!
    title: String!
    description: String
    position: Float!
    created_at: String!
    updated_at: String!
  }

  type TaskConnection {
    edges: [TaskEdge!]!
    pageInfo: PageInfo!
  }

  type TaskEdge {
    node: Task!
    cursor: String!
  }

  type PageInfo {
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
    startCursor: String
    endCursor: String
  }

  type Error {
    code: ErrorCode!
    message: String!
    field: String
  }

  # Queries
  type Query {
    # Get a board with all columns and tasks
    board(id: ID!): Board

    # Get columns for a board
    columns(boardId: ID!): [Column!]!

    # Get tasks in a column with pagination
    columnTasks(columnId: ID!, first: Int, after: String): TaskConnection!

    # Get a single task
    task(id: ID!): Task

    # Get current user
    me: User

    # Health check
    health: String!
  }

  # Mutations
  type Mutation {
    # Create a new task
    createTask(input: CreateTaskInput!): CreateTaskPayload!

    # Update an existing task
    updateTask(input: UpdateTaskInput!): UpdateTaskPayload!

    # Delete a task
    deleteTask(id: ID!): DeleteTaskPayload!

    # Move a task to a different column
    moveTask(input: MoveTaskInput!): MoveTaskPayload!

    # Reorder a task within its column
    reorderTask(input: ReorderTaskInput!): ReorderTaskPayload!
  }

  # Input types
  input CreateTaskInput {
    columnId: ID!
    title: String!
    description: String
  }

  input UpdateTaskInput {
    id: ID!
    title: String
    description: String
  }

  input MoveTaskInput {
    taskId: ID!
    targetColumnId: ID!
    position: Float!
  }

  input ReorderTaskInput {
    taskId: ID!
    newPosition: Float!
  }

  # Payload types
  type CreateTaskPayload {
    task: Task
    errors: [Error!]
  }

  type UpdateTaskPayload {
    task: Task
    errors: [Error!]
  }

  type DeleteTaskPayload {
    success: Boolean!
    errors: [Error!]
  }

  type MoveTaskPayload {
    task: Task
    errors: [Error!]
  }

  type ReorderTaskPayload {
    task: Task
    errors: [Error!]
  }
`;
