import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type ListHeaderProps = Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  titleWidthRatio?: number;
  description?: ReactNode;
  descriptionPosition?: 'top' | 'bottom';
  right?: ReactNode;
  rightAlignment?: 'center' | 'bottom';
};

export function ListHeader({
  title,
  titleWidthRatio = 0.66,
  description,
  descriptionPosition = 'top',
  right,
  rightAlignment = 'center',
  className,
  ...props
}: ListHeaderProps) {
  const ratio = Number.isFinite(titleWidthRatio) ? Math.min(1, Math.max(0, titleWidthRatio)) : 0.66;
  return (
    <div
      {...props}
      className={cn(
        'ds-list-header ds:flex ds:gap-4 ds:px-6 ds:pt-4 ds:pb-2 ds:text-content',
        className,
      )}
    >
      <div
        className="ds:min-w-0 ds:flex ds:flex-col ds:gap-1"
        style={{ flex: right != null ? `${ratio} 1 0%` : '1 1 0%' }}
      >
        {descriptionPosition === 'top' && description != null && <div>{description}</div>}
        <div>{title}</div>
        {descriptionPosition === 'bottom' && description != null && <div>{description}</div>}
      </div>
      {right != null && (
        <div
          className={cn(
            'ds:min-w-0 ds:flex ds:justify-end ds:text-right',
            rightAlignment === 'bottom' ? 'ds:self-end' : 'ds:self-center',
          )}
          style={{ flex: `${1 - ratio} 1 0%` }}
        >
          {right}
        </div>
      )}
    </div>
  );
}
