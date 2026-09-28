import type { ComponentPropsWithRef } from 'react';
import { cn } from '../../utils/cn';
import { textStyle, type ParagraphOptions } from '../typhography/text-style';

export function Chevron({
  direction = 'right',
  color,
  ...props
}: ComponentPropsWithRef<'svg'> & { direction?: 'right' | 'down'; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color ?? 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d={direction === 'down' ? 'm6 9 6 6 6-6' : 'm9 6 6 6-6 6'} />
    </svg>
  );
}
export type TextButtonProps = Omit<ComponentPropsWithRef<'button'>, 'color'> &
  ParagraphOptions & {
    size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge';
    variant?: 'clear' | 'arrow' | 'underline';
    htmlType?: 'button' | 'submit' | 'reset';
  };
const buttonTypography = {
  xsmall: 't7',
  small: 't6',
  medium: 't5',
  large: 't4',
  xlarge: 't3',
  xxlarge: 'st2',
} as const;
export function TextButton({
  size = 'medium',
  variant = 'clear',
  typography = buttonTypography[size],
  fontWeight = 'medium',
  color,
  type = 'button',
  htmlType,
  className,
  style,
  children,
  ...props
}: TextButtonProps) {
  return (
    <button
      {...props}
      type={htmlType ?? type}
      className={cn(
        'ds:inline-flex ds:min-h-11 ds:max-w-full ds:items-center ds:gap-1 ds:border-0 ds:bg-transparent ds:p-0 ds:text-left ds:text-content ds:disabled:opacity-45',
        variant === 'underline' && 'ds:underline ds:underline-offset-4',
        className,
      )}
      style={{ ...textStyle({ typography, fontWeight, color }), ...style }}
    >
      <span className="ds:min-w-0 ds:whitespace-pre-wrap ds:break-words">{children}</span>
      {variant === 'arrow' && <Chevron className="ds:shrink-0" />}
    </button>
  );
}
export type SelectorProps = Omit<TextButtonProps, 'size' | 'type' | 'variant'> & {
  type?: 'arrow' | 'select';
};
export function Selector({ children, type = 'select', ...props }: SelectorProps) {
  return (
    <TextButton aria-haspopup="listbox" {...props}>
      <span className="ds:inline-flex ds:max-w-full ds:items-center ds:gap-1">
        <span className="ds:min-w-0 ds:break-words">{children}</span>
        <Chevron direction={type === 'arrow' ? 'right' : 'down'} className="ds:shrink-0" />
      </span>
    </TextButton>
  );
}
