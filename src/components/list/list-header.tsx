import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Chevron, Selector, TextButton } from '../controls/text-controls';
import { Paragraph, textStyle } from '../typhography/paragraph';
import type {
  ListHeaderDescriptionParagraphProps,
  ListHeaderRightArrowProps,
  ListHeaderRightTextProps,
  ListHeaderTitleParagraphProps,
  ListHeaderTitleSelectorProps,
  ListHeaderTitleTextButtonProps,
} from './list-header.types';

export type ListHeaderProps = Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> & {
  title: ReactNode;
  titleWidthRatio?: number;
  description?: ReactNode;
  descriptionPosition?: 'top' | 'bottom';
  right?: ReactNode;
  rightAlignment?: 'center' | 'bottom';
};

function ListHeaderRoot({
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

function TitleParagraph(props: ListHeaderTitleParagraphProps) {
  return <Paragraph {...props} />;
}

function DescriptionParagraph(props: ListHeaderDescriptionParagraphProps) {
  return <Paragraph typography="t6" color="var(--ds-muted)" {...props} />;
}

function TitleSelector(props: ListHeaderTitleSelectorProps) {
  return <Selector fontWeight="bold" {...props} />;
}

function TitleTextButton(props: ListHeaderTitleTextButtonProps) {
  return <TextButton variant="underline" {...props} />;
}

function RightText(props: ListHeaderRightTextProps) {
  return <Paragraph color="var(--ds-muted)" {...props} />;
}
function RightArrow({
  typography,
  color = 'var(--ds-muted)',
  textColor = 'var(--ds-muted)',
  type = 'button',
  children,
  className,
  style,
  ...props
}: ListHeaderRightArrowProps) {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        'ds:inline-flex ds:min-h-11 ds:max-w-full ds:items-center ds:justify-end ds:gap-1 ds:border-0 ds:bg-transparent ds:p-0 ds:text-right ds:disabled:opacity-45',
        className,
      )}
      style={{ ...textStyle({ typography, color: textColor }), ...style }}
    >
      <span className="ds:min-w-0 ds:break-words">{children}</span>
      <Chevron color={color} className="ds:shrink-0" />
    </button>
  );
}
export const ListHeader = Object.assign(ListHeaderRoot, {
  TitleParagraph,
  TitleSelector,
  TitleTextButton,
  DescriptionParagraph,
  RightText,
  RightArrow,
});
