import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio runtime error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080D18] text-[#F5F7FA] flex flex-col items-center justify-center px-6 text-center">
          <div className="max-w-lg rounded-2xl p-8 bg-[#0D1524] border border-cyan-500/30">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
              Runtime Error Detected
            </p>
            <h1 className="text-2xl font-bold mb-3">Something went wrong loading the portfolio.</h1>
            <p className="text-sm font-mono text-rose-300 bg-[#080D18] rounded-lg p-3 border border-rose-500/25 mb-6 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 to-teal-300 cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
