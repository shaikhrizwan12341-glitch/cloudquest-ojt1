import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('CloudQuest runtime error:', error, info);
  }

  handleRecover = () => {
    try {
      localStorage.removeItem('cloudquest_module_attempts_v1');
    } catch {
      // ignore
    }
    window.location.hash = '#/home';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-midnight-navy text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl bg-surface-container border border-outline-variant p-6 flex flex-col gap-4">
            <h1 className="font-headline text-xl font-bold text-on-surface">
              CloudQuest Recovery
            </h1>
            <p className="text-sm text-on-surface-variant">
              A temporary browser state error occurred ({this.state.message}). Resetting cached session state will restore the app immediately.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="px-4 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold cursor-pointer"
            >
              Reload CloudQuest
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
