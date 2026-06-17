import React from 'react';
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('[ErrorBoundary] Caught error:', error, errorInfo);
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            // Allow a custom fallback via props
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '320px',
                    padding: '48px 24px',
                    textAlign: 'center',
                    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                }}>
                    {/* Icon */}
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #fee2e2, #fecaca)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '24px',
                    }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>

                    <h2 style={{
                        fontSize: '20px',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: '0 0 8px 0',
                        letterSpacing: '-0.025em',
                    }}>
                        Something went wrong
                    </h2>

                    <p style={{
                        fontSize: '14px',
                        color: '#64748b',
                        margin: '0 0 24px 0',
                        maxWidth: '400px',
                        lineHeight: 1.6,
                    }}>
                        An unexpected error occurred while rendering this section.
                        Please try again or refresh the page.
                    </p>

                    {this.state.error && (
                        <pre style={{
                            fontSize: '11px',
                            color: '#94a3b8',
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '12px',
                            padding: '12px 16px',
                            margin: '0 0 24px 0',
                            maxWidth: '500px',
                            overflow: 'auto',
                            textAlign: 'left',
                        }}>
                            {this.state.error.toString()}
                        </pre>
                    )}

                    <button
                        onClick={this.handleRetry}
                        style={{
                            padding: '10px 28px',
                            fontSize: '13px',
                            fontWeight: 700,
                            color: '#ffffff',
                            background: '#0f172a',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            letterSpacing: '0.025em',
                        }}
                        onMouseOver={(e) => e.target.style.background = '#f59e0b'}
                        onMouseOut={(e) => e.target.style.background = '#0f172a'}
                    >
                        Try Again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
