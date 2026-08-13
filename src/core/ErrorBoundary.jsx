import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Demo failed', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <section className="panel danger-panel">
          <h2>Demo failed</h2>
          <pre>{this.state.error.message}</pre>
          <button onClick={() => this.setState({ error: null })}>Retry</button>
        </section>
      );
    }
    return this.props.children;
  }
}
