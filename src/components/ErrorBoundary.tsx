import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in UI:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAF8] text-[#141413] flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-5 bg-white border border-[#E8E6E1] p-8 sm:p-10">
            <h1 className="font-display text-3xl font-medium text-[#141413]">Asif Iqbal</h1>
            <p className="text-[#575550] text-sm leading-relaxed">
              We encountered a brief rendering issue. Please reload to resume your experience.
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.href = '/';
              }}
              className="px-6 py-3 bg-[#141413] hover:bg-[#A67C37] text-[#FAFAF8] font-medium text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              Reload Homepage
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
