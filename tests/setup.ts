import '@testing-library/jest-dom'

// Mock environment variables for tests
process.env.REACT_APP_API_URL = 'http://localhost:4000/graphql'
process.env.NODE_ENV = 'test'
process.env.DATABASE_URL = ':memory:'

// Global test timeout
jest.setTimeout(10000)
