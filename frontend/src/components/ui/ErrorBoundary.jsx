import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  reset = () => this.setState({ hasError: false })

  render() {
    if (!this.state.hasError) return this.props.children

    const { compact = false } = this.props
    return (
      <div
        role="alert"
        className="rounded-2xl border border-bad/40 bg-bad/10 p-6 text-sm text-slate-900 dark:text-slate-100"
      >
        <p className="font-semibold">
          {compact ? 'This section could not load.' : 'Something went wrong on this page.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={this.reset}
            className="h-10 rounded-lg border border-slate-300 px-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none dark:border-white/20"
          >
            Try again
          </button>
          {!compact && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-10 rounded-lg border border-slate-300 px-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none dark:border-white/20"
            >
              Reload the page
            </button>
          )}
        </div>
      </div>
    )
  }
}