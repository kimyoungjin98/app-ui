import type { ComponentPropsWithRef, CSSProperties } from "react";
import { buttonParts, buttonStyles } from "./button.styles";

type ButtonOptions = {
  color?: "primary" | "dark" | "danger" | "light";
  /**
   * `glass` and `glass-prominent` are for floating controls over content (see README Liquid Glass).
   * Both ignore `color`; `glass-prominent` is tinted with the primary color.
   */
  variant?: "fill" | "weak" | "solid" | "soft" | "ghost" | "glass" | "glass-prominent";
  display?: "inline" | "block" | "full";
  size?: "small" | "medium" | "large" | "xlarge";
  loading?: boolean;
  disabled?: boolean;
  htmlStyle?: CSSProperties;
  /** Kept for existing callers; color takes precedence when both are supplied. */
  tone?: "primary" | "neutral" | "danger";
};

export type NativeButtonProps = Omit<
  ComponentPropsWithRef<"button">,
  keyof ButtonOptions | "color"
> &
  ButtonOptions & { as?: "button" };

type AnchorButtonProps = Omit<
  ComponentPropsWithRef<"a">,
  keyof ButtonOptions | "color" | "type" | "href"
> &
  ButtonOptions & { as: "a"; href: string; type?: never };

export type ButtonProps = NativeButtonProps | AnchorButtonProps;

export function Button({
  as = "button",
  color,
  variant = "fill",
  display = "inline",
  size = "xlarge",
  tone = "primary",
  loading = false,
  disabled = false,
  htmlStyle,
  style,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const resolvedColor = color ?? (tone === "neutral" ? "dark" : tone);
  const inactive = disabled || loading;
  const buttonClass = buttonStyles(
    size,
    resolvedColor,
    variant,
    display,
    className,
  );
  const content = (
    <>
      {loading && (
        <svg
          aria-hidden="true"
          className={buttonParts.spinner}
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="3"
            opacity=".3"
          />
          <path
            d="M12 3a9 9 0 0 1 9 9"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
      {children}
    </>
  );

  if (as === "a") {
    const { href, onClick, tabIndex, ...anchorProps } =
      props as ComponentPropsWithRef<"a">;
    return (
      <a
        {...anchorProps}
        href={inactive ? undefined : href}
        onClick={inactive ? (event) => event.preventDefault() : onClick}
        tabIndex={inactive ? -1 : tabIndex}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        style={htmlStyle ?? style}
        className={buttonClass}
      >
        {content}
      </a>
    );
  }

  const buttonProps = props as ComponentPropsWithRef<"button">;
  return (
    <button
      {...buttonProps}
      type={buttonProps.type ?? "button"}
      disabled={inactive}
      aria-busy={loading || undefined}
      style={htmlStyle ?? style}
      className={buttonClass}
    >
      {content}
    </button>
  );
}
