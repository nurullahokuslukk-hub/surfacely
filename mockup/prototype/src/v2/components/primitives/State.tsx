import type { ReactNode } from "react";

export function V2EmptyState({ message }: { message: ReactNode }) {
  return <div className="v2-state-box">{message}</div>;
}

export function V2LoadingState({ message }: { message: ReactNode }) {
  return (
    <div className="v2-state-box" role="status" aria-live="polite">
      <div className="v2-spinner" aria-hidden="true" />
      {message}
    </div>
  );
}

export function V2ErrorState({ message }: { message: ReactNode }) {
  return (
    <div className="v2-state-box v2-state-box--error" role="alert">
      {message}
    </div>
  );
}

export function V2Skeleton({ height = "1rem" }: { height?: string }) {
  return <div className="v2-skeleton" style={{ height }} aria-hidden="true" />;
}
