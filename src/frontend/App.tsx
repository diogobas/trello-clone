import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ApolloProvider } from '@apollo/client'
import { Container, Box } from '@mui/material'
import { apolloClient } from './services/apolloClient'
import { theme } from './theme/index'
import ErrorBoundary from './components/Common/ErrorBoundary'
import KanbanPage from './pages/KanbanPage'

const ThemeProvider = (props: any) => {
  const { theme: themeObj, children } = props
  const MUIThemeProvider = require('@mui/material/styles').ThemeProvider
  return React.createElement(MUIThemeProvider, { theme: themeObj }, children)
}

function App(): React.ReactElement {
  return React.createElement(
    ApolloProvider,
    { client: apolloClient },
    React.createElement(
      ThemeProvider,
      { theme },
      React.createElement(
        ErrorBoundary,
        null,
        React.createElement(
          Router,
          null,
          React.createElement(
            Container,
            { maxWidth: 'lg' },
            React.createElement(
              Box,
              { sx: { py: 4 } },
              React.createElement(
                Routes,
                null,
                React.createElement(Route, { path: '/', element: React.createElement(KanbanPage) }),
                React.createElement(Route, { path: '*', element: React.createElement(Navigate, { to: '/' }) })
              )
            )
          )
        )
      )
    )
  )
}

export default App
