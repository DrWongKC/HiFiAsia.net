import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  readonly children: ReactNode
}

interface ErrorBoundaryState {
  readonly hasError: boolean
}

/**
 * Top-level boundary catching unexpected rendering errors without crashing the full page.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public override state: ErrorBoundaryState = { hasError: false }

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('HiFiAsia render error:', error, info.componentStack)
  }

  private handleReload = (): void => {
    window.location.assign(window.location.pathname)
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main
          style={{
            maxWidth: '560px',
            margin: '80px auto',
            padding: '32px',
            borderRadius: '12px',
            border: '1px solid var(--border-hairline)',
            background: 'var(--bg-elevated)',
          }}
        >
          <h1 style={{ marginTop: 0 }}>Signal Interrupted</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Something unexpected happened while rendering this article. Return to
            the journal index to continue reading.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              marginTop: '16px',
              padding: '10px 18px',
              borderRadius: '8px',
              border: '1px solid var(--accent-amber-border)',
              background: 'var(--accent-amber-soft)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Reload Journal
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
