import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled error:', error, info.componentStack)
  }

  handleReload = () => {
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-state">
          <div className="container">
            <h1>Something went wrong</h1>
            <p>An unexpected error occurred. Please reload the page to continue.</p>
            <button type="button" className="btn btn-primary" onClick={this.handleReload}>
              Reload
            </button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
