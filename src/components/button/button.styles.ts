import { cn } from '../../utils/cn';
import type { ButtonProps } from './button';

type Size = NonNullable<ButtonProps['size']>;
type Color = NonNullable<ButtonProps['color']>;
type Variant = NonNullable<ButtonProps['variant']>;
type Display = NonNullable<ButtonProps['display']>;

const base = cn(
  'ds:inline-flex ds:items-center ds:justify-center ds:gap-2 ds:rounded-md ds:border-0',
  'ds:font-semibold ds:leading-6 ds:transition-all ds:duration-theme',
  'ds:disabled:opacity-45 ds:disabled:pointer-events-none ds:aria-disabled:opacity-45 ds:aria-disabled:pointer-events-none ds:active:scale-95',
);

const sizes = {
  small: 'ds:min-h-9 ds:px-3 ds:text-sm',
  medium: 'ds:min-h-11 ds:px-4 ds:text-sm',
  large: 'ds:min-h-12 ds:px-5 ds:text-body',
  xlarge: 'ds:min-h-14 ds:px-6 ds:text-base',
  sm: 'ds:min-h-11 ds:px-4 ds:text-sm',
  md: 'ds:min-h-12 ds:px-5 ds:text-body',
  lg: 'ds:min-h-14 ds:px-6 ds:text-base',
} satisfies Record<Size, string>;

const displays = {
  inline: '',
  block: 'ds:flex ds:w-full',
  full: 'ds:flex ds:w-full ds:rounded-none',
} satisfies Record<Display, string>;

const colors = {
  primary: {
    solid: 'ds:bg-primary ds:text-white ds:hover:bg-primary-hover ds:active:bg-primary-pressed',
    soft: 'ds:bg-primary-soft ds:text-primary-text ds:hover:bg-primary-soft-hover ds:active:bg-primary-soft-pressed',
    ghost: 'ds:bg-transparent ds:text-primary-text ds:hover:bg-black/8 ds:active:bg-black/16',
  },
  dark: {
    solid: 'ds:bg-content ds:text-surface ds:hover:bg-content-hover ds:active:bg-content-pressed',
    soft: 'ds:bg-subtle ds:text-content ds:hover:bg-subtle-hover ds:active:bg-subtle-pressed',
    ghost: 'ds:bg-transparent ds:text-muted ds:hover:bg-black/8 ds:active:bg-black/16',
  },
  danger: {
    solid: 'ds:bg-danger ds:text-white ds:hover:bg-danger-hover ds:active:bg-danger-pressed',
    soft: 'ds:bg-danger-soft ds:text-danger ds:hover:bg-danger-soft-hover ds:active:bg-danger-soft-pressed',
    ghost: 'ds:bg-transparent ds:text-danger ds:hover:bg-black/8 ds:active:bg-black/16',
  },
  light: {
    solid:
      'ds:bg-button-light ds:text-button-light-text ds:hover:bg-button-light-hover ds:active:bg-button-light-pressed',
    soft: 'ds:bg-button-light-soft ds:text-button-light ds:hover:bg-button-light-soft-hover ds:active:bg-button-light-soft-pressed',
    ghost: 'ds:bg-transparent ds:text-button-light ds:hover:bg-black/8 ds:active:bg-black/16',
  },
} satisfies Record<Color, Record<Exclude<Variant, 'fill' | 'weak'>, string>>;

const weakInteraction =
  'ds:hover:bg-[color-mix(in_srgb,color-mix(in_srgb,var(--ds-button-weak-color)_10%,transparent)_90%,black)] ds:active:bg-[color-mix(in_srgb,color-mix(in_srgb,var(--ds-button-weak-color)_10%,transparent)_80%,black)]';

const weakColors = {
  primary: cn(
    'ds:bg-primary/10 ds:text-primary-text ds:[--ds-button-weak-color:var(--ds-primary)]',
    weakInteraction,
  ),
  dark: cn(
    'ds:bg-content/10 ds:text-content ds:[--ds-button-weak-color:var(--ds-content)]',
    weakInteraction,
  ),
  danger: cn(
    'ds:bg-danger/10 ds:text-danger ds:[--ds-button-weak-color:var(--ds-danger)]',
    weakInteraction,
  ),
  light:
    'ds:bg-button-light-soft ds:text-button-light ds:hover:bg-button-light-soft-hover ds:active:bg-button-light-soft-pressed',
} satisfies Record<Color, string>;

export function buttonStyles(
  size: Size,
  color: Color,
  variant: Variant,
  display: Display,
  className?: string,
) {
  const colorStyle =
    variant === 'weak' ? weakColors[color] : colors[color][variant === 'fill' ? 'solid' : variant];
  return cn(base, sizes[size], displays[display], colorStyle, className);
}

export const buttonParts = {
  spinner: 'ds:size-4 ds:animate-spin ds:motion-reduce:animate-none',
  icon: 'ds:shrink-0 ds:px-0! w-max',
};
