import { cn } from '../../utils/cn';
import {
  ParagraphSizes,
  ParagraphTones,
  ParagraphWeights,
  textStyle,
  type ParagraphProps,
} from './paragraph.types';
export { textStyle } from './paragraph.types';
export type {
  ParagraphOptions,
  ParagraphProps,
  ParagraphWeight,
  Typography,
} from './paragraph.types';

export function Paragraph({
  as: Tag = 'p',
  typography,
  fontWeight,
  color,
  size = 'md',
  weight = 'regular',
  tone = 'default',
  className,
  style,
  ...props
}: ParagraphProps) {
  const typed = typography !== undefined;
  return (
    <Tag
      {...props}
      className={cn(
        'ds:m-0 ds:min-w-0 ds:whitespace-pre-wrap ds:break-words',
        typed ? undefined : ParagraphSizes[size],
        typed ? undefined : ParagraphWeights[weight],
        typed ? undefined : ParagraphTones[tone],
        className,
      )}
      style={{
        ...(typed ? textStyle({ typography, fontWeight, color }) : color ? { color } : {}),
        ...style,
      }}
    />
  );
}
