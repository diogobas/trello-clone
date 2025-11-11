import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'
import express, { Express } from 'express'
import { typeDefs } from './schema/typeDefs.ts'
import { createResolvers } from './resolvers/index.ts'
import { initDatabase, getDatabase } from './database/db.ts'
import { errorHandler } from './middleware/errorHandler.ts'

export async function setupApolloServer(): Promise<ApolloServer> {
  // Initialize database
  await initDatabase()

  // Create resolvers with database context
  const db = getDatabase()
  const resolvers = createResolvers(db)

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    formatError: (error) => {
      console.error('GraphQL Error:', error)
      return {
        message: error.message,
        extensions: {
          code: error.extensions?.code || 'INTERNAL_ERROR',
        },
      }
    },
  })

  return server
}

export async function startServer(): Promise<void> {
  const PORT = parseInt(process.env.BACKEND_PORT || '4000', 10)

  try {
    const server = await setupApolloServer()

    const { url } = await startStandaloneServer(server, {
      listen: { port: PORT },
    })

    console.log(`🚀 Apollo Server running at ${url}`)
  } catch (error) {
    console.error('❌ Server startup failed:', error)
    process.exit(1)
  }
}

export function setupExpressServer(app: Express): void {
  // Error handling middleware
  app.use(errorHandler)

  // Health check endpoint
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
  })
}
