import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { Container, Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { apolloClient } from './services/apolloClient';
import { theme } from './theme/index';
import ErrorBoundary from './components/Common/ErrorBoundary';
import KanbanPage from './pages/KanbanPage';

function App(): React.ReactElement {
  React.useEffect(() => {
    console.log('App component mounted');
  }, []);

  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ErrorBoundary>
          <Router>
            <Container maxWidth="lg">
              <Box sx={{ py: 4 }}>
                <Routes>
                  <Route path="/" element={<KanbanPage />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </Box>
            </Container>
          </Router>
        </ErrorBoundary>
      </ThemeProvider>
    </ApolloProvider>
  );
}

export default App;
