import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container">
          <div className="card error-card">
            <h1>Something went wrong</h1>
            <p className="muted">We apologize for the inconvenience. Please try again.</p>
            <p className="muted error-details">{this.state.error?.message}</p>
            <button onClick={this.reset}>Try again</button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
