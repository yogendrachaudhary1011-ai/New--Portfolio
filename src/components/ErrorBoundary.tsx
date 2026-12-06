import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  isFirestoreError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: "",
      isFirestoreError: false,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let isFirestoreError = false;
    let message = error.message || "Unexpected application error.";
    try {
      const parsed = JSON.parse(error.message) as {
        error?: string;
        operationType?: string;
        path?: string;
      };
      if (parsed && typeof parsed === "object" && parsed.operationType) {
        isFirestoreError = true;
        message = `${parsed.operationType.toUpperCase()} failed${
          parsed.path ? ` on ${parsed.path}` : ""
        }: ${parsed.error ?? "Permission or connection error"}`;
      }
    } catch {
      // Non-JSON error
    }
    return {
      hasError: true,
      errorMessage: message,
      isFirestoreError,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application ErrorBoundary caught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#121417] px-6 text-[#fdfdfd]">
          <div className="max-w-lg border border-white/15 bg-white/[0.03] p-8">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/50">
              {this.state.isFirestoreError ? "Database Error" : "Application Error"}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-light">
              Something went wrong
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-10 items-center rounded-full border border-white bg-white px-5 text-sm text-black transition-colors hover:bg-transparent hover:text-white"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
