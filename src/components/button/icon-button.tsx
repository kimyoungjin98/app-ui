import { cloneElement, type ReactElement, type ReactNode } from 'react';
import { Button, type NativeButtonProps } from './button';
import { buttonParts, buttonStyles } from './button.styles';
import { cn } from '../../utils/cn';

export type IconButtonProps = Omit<NativeButtonProps, 'aria-label'> & {
  'aria-label': string;
  /**
   * Element to render instead of `<button>`, such as a router link: `render={<Link href="/settings" />}`
   * or `render={<a href="/" />}`. Button props, class names and children are merged into it.
   */
  render?: ReactElement<{ className?: string; children?: ReactNode }>;
};

type Size = NonNullable<NativeButtonProps['size']>;

/**
 * Diameter of a glass icon button. Floating controls are 44px circles, so `large` is 44px here
 * (not the 48px of a large Button); omitting `size` is the same as `large`.
 */
const glassDiameters = {
  small: 'ds:size-8!',
  medium: 'ds:size-[38px]!',
  large: 'ds:size-11!',
  xlarge: 'ds:size-14!',
} satisfies Record<Size, string>;

export function IconButton({
  className = '',
  variant = 'ghost',
  tone = 'neutral',
  size,
  render,
  ...props
}: IconButtonProps) {
  const glass = variant === 'glass' || variant === 'glass-prominent';
  const iconClass = cn(
    buttonParts.icon,
    // A floating glass icon button is a circle (button.css makes it `relative` for badges).
    glass && 'ds:rounded-full!',
    glass && glassDiameters[size ?? 'large'],
    className,
    'ds:aspect-square',
  );

  if (render) {
    const { color, display = 'inline', loading, disabled, htmlStyle, style, type: _type, children, ...rest } = props;
    const inactive = Boolean(disabled || loading);
    return cloneElement(render, {
      ...rest,
      'aria-disabled': inactive || undefined,
      'aria-busy': loading || undefined,
      tabIndex: inactive ? -1 : rest.tabIndex,
      onClick: inactive ? (event: { preventDefault: () => void }) => event.preventDefault() : rest.onClick,
      style: htmlStyle ?? style,
      className: cn(
        buttonStyles(
          size ?? 'xlarge',
          color ?? (tone === 'neutral' ? 'dark' : tone),
          variant,
          display,
          iconClass,
        ),
        render.props.className,
      ),
      children,
    } as Record<string, unknown>);
  }

  return <Button {...props} variant={variant} tone={tone} size={size} className={iconClass} />;
}
