import { Component } from 'react';

export class RenderCounter extends Component {
  renderCount = 0;

  render() {
    this.renderCount += 1;
    const { label, compact = false } = this.props;
    return (
      <span
        className={compact ? 'render-count compact' : 'render-count'}
        title="Development StrictMode may intentionally render twice"
      >
        {label}: {this.renderCount}
      </span>
    );
  }
}
