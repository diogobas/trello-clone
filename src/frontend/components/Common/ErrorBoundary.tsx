import React from 'react'
import { Box, Typography, Button } from '@mui/material'

interface Props {
  children: React.ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null })
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return React.createElement(
        Box,
        { sx: { p: 4, textAlign: 'center' } },
        React.createElement(Typography, { variant: 'h5', color: 'error', gutterBottom: true }, 'Oops! Something went wrong'),
        React.createElement(
          Typography,
          { variant: 'body2', sx: { mb: 2 } },
          this.state.error?.message || 'An unexpected error occurred'
        ),
        React.createElement(
          Button,
          { variant: 'contained', onClick: this.handleReset },
          'Try again'
        )
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
