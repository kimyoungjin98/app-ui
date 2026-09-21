import type { ComponentPropsWithRef } from 'react';
import { cn } from '../../utils/cn';

export type SkeletonPattern =
  | 'topList'
  | 'topListWithIcon'
  | 'amountTopList'
  | 'amountTopListWithIcon'
  | 'subtitleList'
  | 'subtitleListWithIcon'
  | 'listOnly'
  | 'listWithIconOnly'
  | 'cardOnly';
export type SkeletonModule =
  'title' | 'subtitle' | 'list' | 'listWithIcon' | 'card' | `spacer(${number})`;
export type SkeletonProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'height'> & {
  height?: string | number;
  pattern?: SkeletonPattern;
  custom?: readonly SkeletonModule[];
  repeatLastItemCount?: number | 'infinite';
  play?: 'show' | 'hide';
  background?: 'white' | 'grey' | 'greyOpacity100';
};

const patterns: Record<SkeletonPattern, readonly SkeletonModule[]> = {
  topList: ['title', 'list'],
  topListWithIcon: ['title', 'listWithIcon'],
  amountTopList: ['title', 'subtitle', 'list'],
  amountTopListWithIcon: ['title', 'subtitle', 'listWithIcon'],
  subtitleList: ['subtitle', 'list'],
  subtitleListWithIcon: ['subtitle', 'listWithIcon'],
  listOnly: ['list'],
  listWithIconOnly: ['listWithIcon'],
  cardOnly: ['card'],
};

function SkeletonItem({ module }: { module: SkeletonModule }) {
  if (module.startsWith('spacer(')) {
    const amount = Number(module.slice(7, -1));
    return (
      <div
        data-kind="spacer"
        aria-hidden="true"
        style={{ height: Number.isFinite(amount) ? Math.max(0, amount) : 0 }}
      />
    );
  }
  if (module === 'title' || module === 'subtitle') {
    return (
      <div data-kind={module} className="ds-skeleton__item" aria-hidden="true">
        <span className={`ds-skeleton__shape ds-skeleton__${module}`} />
      </div>
    );
  }
  if (module === 'card') {
    return (
      <div data-kind="card" className="ds-skeleton__item" aria-hidden="true">
        <span className="ds-skeleton__shape ds-skeleton__card" />
      </div>
    );
  }
  return (
    <div data-kind={module} className="ds-skeleton__item ds-skeleton__row" aria-hidden="true">
      {module === 'listWithIcon' && <span className="ds-skeleton__shape ds-skeleton__icon" />}
      <span className="ds-skeleton__lines">
        <span className="ds-skeleton__shape ds-skeleton__line ds-skeleton__line--primary" />
        <span className="ds-skeleton__shape ds-skeleton__line ds-skeleton__line--secondary" />
      </span>
    </div>
  );
}

export function Skeleton({
  height,
  pattern = 'topList',
  custom,
  repeatLastItemCount = 3,
  play = 'show',
  background = 'grey',
  className,
  style,
  role = 'status',
  'aria-label': label = '불러오는 중',
  ...props
}: SkeletonProps) {
  const modules = custom ?? patterns[pattern];
  const last = modules.at(-1);
  const repeat =
    repeatLastItemCount === 'infinite'
      ? 30
      : Number.isFinite(repeatLastItemCount)
        ? Math.max(0, Math.floor(repeatLastItemCount))
        : 3;
  const items =
    last === undefined
      ? []
      : [...modules.slice(0, -1), ...Array<SkeletonModule>(repeat).fill(last)];
  return (
    <div
      {...props}
      role={role}
      aria-label={label}
      aria-busy={play === 'show'}
      aria-hidden={play === 'hide' || undefined}
      data-pattern={custom === undefined ? pattern : 'custom'}
      data-background={background}
      data-play={play}
      className={cn('ds-skeleton', className)}
      style={{ height, ...style }}
    >
      {items.map((module, index) => (
        <SkeletonItem key={`${index}-${module}`} module={module} />
      ))}
    </div>
  );
}
