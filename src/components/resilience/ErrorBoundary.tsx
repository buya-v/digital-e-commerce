import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center bg-background border border-slate-800 rounded-2xl m-4">
          <div className="bg-red-500/10 p-4 rounded-full mb-4">
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">System Malfunction</h2>
          <p className="text-slate-400 mb-6 max-w-md">
            Our resilience layer caught an unexpected crash. The stack trace has been logged for analysis.
          </p>
          <div className="bg-surface p-4 rounded-lg mb-6 w-full max-w-lg overflow-hidden">
            <code className="text-xs text-red-300 font-mono break-all">
              {this.state.error?.message || 'Unknown Error'}
            </code>
          </div>
          <Button onClick={this.handleRetry} variant="secondary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reinitialize System
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}