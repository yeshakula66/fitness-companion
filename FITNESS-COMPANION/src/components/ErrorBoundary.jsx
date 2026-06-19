import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // In a real app this would report to a logging service.
    console.error('ErrorBoundary caught:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" role="alert">
          <h2>Something pulled a muscle</h2>
          <p className="muted">
            {this.props.message || 'This section hit an error and could not render.'}
            {this.state.error ? ` (${this.state.error.message})` : ''}
          </p>
          <button className="primary" onClick={this.handleReset}>Try again</button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
