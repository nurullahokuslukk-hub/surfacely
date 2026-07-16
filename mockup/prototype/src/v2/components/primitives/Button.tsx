import {
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type BtnVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  loading?: boolean;
}

export function V2Button({
  variant = "primary",
  loading = false,
  disabled,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      type="button"
      className={`v2-btn v2-btn--${variant} ${className}`.trim()}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="v2-btn__loading-indicator" aria-hidden="true">
          …
        </span>
      ) : null}
      {children}
    </button>
  );
}

export function V2Link({ children, href = "#", ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="v2-link" href={href} {...rest}>
      {children}
    </a>
  );
}

export function V2IconButton({
  label,
  children,
  loading = false,
  disabled,
  className = "",
  ...rest
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> & {
  label: string;
  children: ReactNode;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;
  return (
    <button
      type="button"
      className={`v2-btn v2-btn--ghost v2-btn--icon ${className}`.trim()}
      aria-label={label}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="v2-btn__loading-indicator" aria-hidden="true">
          …
        </span>
      ) : null}
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
