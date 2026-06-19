import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultFallback error={this.state.error} onReset={() => this.setState({ hasError: false, error: null })} />
    }
    return this.props.children
  }
}

function DefaultFallback({ error, onReset }) {
  return (
    <div style={{
      minHeight: '60vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 16,
      color: '#f1f5f9', fontFamily: 'Inter, sans-serif', padding: 32
    }}>
      <div style={{ fontSize: '3rem' }}>💥</div>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 600 }}>Something went wrong</h2>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', textAlign: 'center', maxWidth: 360 }}>
        {error?.message || 'An unexpected error occurred.'}
      </p>
      <button onClick={onReset} style={{
        background: '#6366f1', color: '#fff', border: 'none',
        padding: '10px 24px', borderRadius: 8, fontWeight: 600,
        fontSize: '0.9rem', cursor: 'pointer'
      }}>Try Again</button>
    </div>
  )
}

export default ErrorBoundary
