import { cn } from "../../utils/cn";
import type { ButtonProps } from "./button";

type Size = NonNullable<ButtonProps["size"]>;
type Color = NonNullable<ButtonProps["color"]>;
type Variant = NonNullable<ButtonProps["variant"]>;
type Display = NonNullable<ButtonProps["display"]>;

const base = cn(
  "ds:inline-flex ds:items-center ds:justify-center ds:gap-2",
  "ds:font-semibold ds:leading-[1.5] ds:transition-all ds:duration-theme",
  "ds:disabled:opacity-45 ds:disabled:pointer-events-none ds:aria-disabled:opacity-45 ds:aria-disabled:pointer-events-none",
);

// Solid buttons shrink on press; glass buttons swell like a lens and keep the glass border.
const solidPress = "ds:border-0 ds:active:scale-95";
const glassPress = "ds:active:scale-106 ds:ease-(--ds-ease-spring)";

const glassVariants = {
  glass: "ds-glass ds-button--glass",
  "glass-prominent": "ds-glass ds-button--glass-prominent",
} satisfies Record<"glass" | "glass-prominent", string>;

const sizes = {
  small: "ds:h-8 ds:rounded-[8px] ds:px-3 ds:text-[13px]",
  medium: "ds:h-[38px] ds:rounded-[10px] ds:px-3.5 ds:text-sm",
  large: "ds:h-12 ds:rounded-[14px] ds:px-[18px] ds:text-base",
  xlarge: "ds:h-14 ds:rounded-[16px] ds:px-5 ds:text-[17px]",
} satisfies Record<Size, string>;

const displays = {
  inline: "",
  block: "ds:flex ds:w-full",
  full: "ds:flex ds:w-full",
} satisfies Record<Display, string>;

const colors = {
  primary: {
    solid:
      "ds:bg-primary ds:text-white ds:hover:bg-primary-hover ds:active:bg-primary-pressed",
    soft: "ds:bg-primary-soft ds:text-primary-text ds:hover:bg-primary-soft-hover ds:active:bg-primary-soft-pressed",
    ghost:
      "ds:bg-transparent ds:text-primary-text ds:hover:bg-black/8 ds:active:bg-black/16",
  },
  dark: {
    solid:
      "ds:bg-content ds:text-surface ds:hover:bg-content-hover ds:active:bg-content-pressed",
    soft: "ds:bg-subtle ds:text-content ds:hover:bg-subtle-hover ds:active:bg-subtle-pressed",
    ghost:
      "ds:bg-transparent ds:text-muted ds:hover:bg-black/8 ds:active:bg-black/16",
  },
  danger: {
    solid:
      "ds:bg-danger ds:text-white ds:hover:bg-danger-hover ds:active:bg-danger-pressed",
    soft: "ds:bg-danger-soft ds:text-danger ds:hover:bg-danger-soft-hover ds:active:bg-danger-soft-pressed",
    ghost:
      "ds:bg-transparent ds:text-danger ds:hover:bg-black/8 ds:active:bg-black/16",
  },
  light: {
    solid:
      "ds:bg-button-light ds:text-button-light-text ds:hover:bg-button-light-hover ds:active:bg-button-light-pressed",
    soft: "ds:bg-button-light-soft ds:text-button-light ds:hover:bg-button-light-soft-hover ds:active:bg-button-light-soft-pressed",
    ghost:
      "ds:bg-transparent ds:text-button-light ds:hover:bg-black/8 ds:active:bg-black/16",
  },
} satisfies Record<
  Color,
  Record<Exclude<Variant, "fill" | "weak" | "glass" | "glass-prominent">, string>
>;

const weakInteraction =
  "ds:hover:bg-[color-mix(in_srgb,color-mix(in_srgb,var(--ds-button-weak-color)_10%,transparent)_90%,black)] ds:active:bg-[color-mix(in_srgb,color-mix(in_srgb,var(--ds-button-weak-color)_10%,transparent)_80%,black)]";

const weakColors = {
  primary: cn(
    "ds:bg-primary/10 ds:text-primary-text ds:[--ds-button-weak-color:var(--ds-primary)]",
    weakInteraction,
  ),
  dark: cn(
    "ds:bg-content/10 ds:text-content ds:[--ds-button-weak-color:var(--ds-content)]",
    weakInteraction,
  ),
  danger: cn(
    "ds:bg-danger/10 ds:text-danger ds:[--ds-button-weak-color:var(--ds-danger)]",
    weakInteraction,
  ),
  light:
    "ds:bg-button-light-soft ds:text-button-light ds:hover:bg-button-light-soft-hover ds:active:bg-button-light-soft-pressed",
} satisfies Record<Color, string>;

export function buttonStyles(
  size: Size,
  color: Color,
  variant: Variant,
  display: Display,
  className?: string,
) {
  if (variant === "glass" || variant === "glass-prominent") {
    // Glass ignores color: the plain glass reads as content, the prominent one as primary.
    return cn(
      base,
      glassPress,
      sizes[size],
      displays[display],
      glassVariants[variant],
      className,
    );
  }
  const colorStyle =
    variant === "weak"
      ? weakColors[color]
      : colors[color][variant === "fill" ? "solid" : variant];
  return cn(
    base,
    solidPress,
    sizes[size],
    displays[display],
    colorStyle,
    className,
  );
}

export const buttonParts = {
  spinner: "ds:size-4 ds:animate-spin ds:motion-reduce:animate-none",
  icon: "ds:shrink-0 ds:px-0! w-max",
};
