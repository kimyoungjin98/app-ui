import type { ComponentPropsWithRef } from 'react';
export type TextProps = ComponentPropsWithRef<'p'> & {
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'display';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  tone?: 'default' | 'muted' | 'primary' | 'danger';
};
const sizes = {
  xs: 'ds:text-xs ds:leading-5',
  sm: 'ds:text-sm ds:leading-6',
  md: 'ds:text-base ds:leading-7',
  lg: 'ds:text-xl ds:leading-8',
  xl: 'ds:text-2xl ds:leading-9',
  display: 'ds:text-4xl ds:leading-tight ds:tracking-tight',
};
const weights = {
  regular: 'ds:font-normal',
  medium: 'ds:font-medium',
  semibold: 'ds:font-semibold',
  bold: 'ds:font-bold',
};
const tones = {
  default: 'ds:text-content',
  muted: 'ds:text-muted',
  primary: 'ds:text-primary-text',
  danger: 'ds:text-danger',
};
export function Text({
  as: Tag = 'p',
  size = 'md',
  weight = 'regular',
  tone = 'default',
  className = '',
  ...props
}: TextProps) {
  return (
    <Tag
      {...props}
      className={`ds:m-0 ${sizes[size]} ${weights[weight]} ${tones[tone]} ${className}`}
    />
  );
}
