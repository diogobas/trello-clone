import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client';
import { onError } from '@apollo/client/link/error';

// Error handling link
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }: any) => {
  if (graphQLErrors) {
    for (const err of graphQLErrors) {
      console.error(`[GraphQL error]: Message: ${err.message}, Location: ${err.locations}`);

      if (err.extensions?.code === 'UNAUTHENTICATED') {
        // Handle authentication errors
        console.warn('Authentication required');
      }
    }
  }

  if (networkError) {
    console.error(`[Network error]: ${networkError}`);

    if ('statusCode' in networkError && networkError.statusCode === 401) {
      // Handle unauthorized
      console.warn('Unauthorized access');
    }
  }

  return forward(operation);
});

// HTTP link to Apollo Server
const httpLink = new HttpLink({
  uri: process.env.REACT_APP_API_URL || 'http://localhost:4000/graphql',
  credentials: 'include', // Include cookies for future auth
});

// Combine links
const link = ApolloLink.from([errorLink, httpLink]);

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
            merge(_existing: any, incoming: any) {
              return incoming;
            },
          },
          columnTasks: {
            merge(_existing: any, incoming: any) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
    query: {
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
    },
  },
});
