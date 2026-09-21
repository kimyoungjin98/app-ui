import type { ComponentPropsWithRef } from 'react';
import { cn } from '../../utils/cn';
import { Skeleton } from '../skeleton/skeleton';

export type ListRowLoaderProps = ComponentPropsWithRef<'div'> & {
  type?: 'square' | 'circle' | 'bar';
  verticalPadding?: 'extraSmall' | 'small' | 'medium' | 'large';
};
const padding = { extraSmall: 'ds:py-1', small: 'ds:py-2', medium: 'ds:py-3', large: 'ds:py-4' };
export function ListRowLoader({
  type = 'square',
  verticalPadding = 'medium',
  className,
  ...props
}: ListRowLoaderProps) {
  return (
    <Skeleton
      {...props}
      pattern={type === 'bar' ? 'listOnly' : 'listWithIconOnly'}
      repeatLastItemCount={1}
      data-loader-shape={type}
      className={cn('ds:px-6', padding[verticalPadding], className)}
    />
  );
}
