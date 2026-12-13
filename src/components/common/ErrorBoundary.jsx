import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container py-5">
          <div className="editorial-card p-4 p-md-5 text-center">
            <h1 className="h3 mb-3">Something went wrong rendering this view</h1>
            <p className="text-secondary mb-4">
              Please return to the homepage or refresh the page to continue exploring the portfolio.
            </p>
            <Link
              to="/"
              className="btn-navy"
              onClick={() => this.setState({ hasError: false })}
            >
              <i className="bi bi-house" aria-hidden="true" />
              Return to Home
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
