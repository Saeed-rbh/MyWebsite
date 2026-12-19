import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.props.onError?.(true);
        if (import.meta.env.DEV) this.setState({ error, errorInfo });
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback !== undefined) return this.props.fallback;
            return (
                <main style={{
                    position: 'absolute',
                    inset: '90px 0 100px',
                    overflowY: 'auto',
                    backgroundColor: '#100e0c',
                    padding: '20px',
                    textAlign: 'center',
                    color: '#faf9f1',
                    fontFamily: 'Rubik, sans-serif'
                }}>
                    <h1>This page couldn’t load</h1>
                    <p role="alert">Reload the page to try again.</p>
                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            padding: '10px 20px',
                            fontSize: '16px',
                            cursor: 'pointer',
                            backgroundColor: '#d49d81',
                            color: '#100e0c',
                            border: 'none',
                            borderRadius: 'calc(5px * var(--apple-radius-scale, 1))',
                            cornerShape: 'var(--apple-corner, round)'
                        }}
                    >
                        Reload Page
                    </button>

                    {import.meta.env.DEV && this.state.error && (
                        <details style={{ whiteSpace: 'pre-wrap', marginTop: '20px', textAlign: 'left', backgroundColor: '#211a15', padding: '15px' }}>
                            <summary>Error Details</summary>
                            <br />
                            <strong>{this.state.error.toString()}</strong>
                            <br />
                            {this.state.errorInfo.componentStack}
                        </details>
                    )}
                </main>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
