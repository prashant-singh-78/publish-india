import React from 'react';
import Card, { CardTitle, CardContent } from './ui/Card';
import Button from './ui/Button';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--muted-bg)' }}>
          <Card style={{ maxWidth: '500px', width: '100%' }}>
            <CardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', padding: '2rem' }}>
              <div style={{ fontSize: '3rem', color: '#ff3d71' }}>⚠️</div>
              <div>
                <CardTitle style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Something went wrong</CardTitle>
                <p style={{ color: 'var(--muted)', margin: 0 }}>An unexpected error occurred in the application.</p>
              </div>
              <Button onClick={() => window.location.reload()}>Reload Page</Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
