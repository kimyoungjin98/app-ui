import { cn } from '../../../utils/cn';
import { Icon } from '../../icon';
import { ParagraphTypography } from '../paragraph.styles';
import type { ParagraphIconProps } from './paragraph-icon.types';

export function ParagraphIcon({ name, id, style, className, typography }: ParagraphIconProps) {
  return (
    <span
      id={id}
      className={cn('ds:inline-flex ds:align-text-bottom', className)}
      style={{
        ...(typography ? ParagraphTypography[typography] : {}),
        width: '1em',
        height: '1em',
        ...style,
      }}
    >
      <Icon name={name} className="ds:size-full" />
    </span>
  );
}
