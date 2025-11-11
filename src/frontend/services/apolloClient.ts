import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client'
import { onError } from '@apollo/client/link/error'

// Error handling link
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    for (const err of graphQLErrors) {
      console.error(`[GraphQL error]: Message: ${err.message}, Location: ${err.locations}`)

      if (err.extensions?.code === 'UNAUTHENTICATED') {
        // Handle authentication errors
        console.warn('Authentication required')
      }
    }
  }

  if (networkError) {
    console.error(`[Network error]: ${networkError}`)

    if (networkError.statusCode === 401) {
      // Handle unauthorized
      console.warn('Unauthorized access')
    }
  }

  return forward(operation)
})

// HTTP link to Apollo Server
const httpLink = new HttpLink({
  uri: process.env.REACT_APP_API_URL || 'http://localhost:4000/graphql',
  credentials: 'include', // Include cookies for future auth
})

// Combine links
const link = ApolloLink.from([errorLink, httpLink])

// Create Apollo Client
export const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache({
    typePolicies: {
      Board: {
        keyFields: ['id'],
      },
      Column: {
        keyFields: ['id'],
      },
      Task: {
        keyFields: ['id'],
      },
      Query: {
        fields: {
          board: {
            merge(existing, incoming) {
              return incoming
            },
          },
          columnTasks: {
            merge(existing, incoming) {
              return incoming
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
    },
    query: {
      fetchPolicy: 'cache-and-network',
      errorPolicy: 'all',
    },
  },
})
