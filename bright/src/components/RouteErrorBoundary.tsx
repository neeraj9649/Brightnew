import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode }
interface State { hasError: boolean }

class RouteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("RouteErrorBoundary caught an error:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-semibold text-primary-color">Oops! Something went wrong</h1>
        <p className="text-gray">An unexpected error occurred. Please try reloading the page.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded bg-primary-color px-4 py-2 font-medium text-white hover:opacity-90"
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default RouteErrorBoundary;
