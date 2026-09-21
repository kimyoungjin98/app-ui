import { cn } from '../../utils/cn';
import { textStyle } from '../typhography/paragraph';
import { presets, type ListRowTextsProps } from './list-row-texts.types';

export function ListRowTexts({
  type,
  top,
  middle,
  bottom,
  marginTop,
  className,
  style,
  ...props
}: ListRowTextsProps) {
  const lines = presets[type];
  const contents =
    lines.length === 3 ? [top, middle, bottom] : lines.length === 2 ? [top, bottom] : [top];
  return (
    <span
      {...props}
      className={cn(
        'ds:block ds:min-w-0 ds:break-words',
        type.startsWith('Right') && 'ds:text-right',
        className,
      )}
      style={{ marginTop, ...style }}
    >
      {contents.map(
        (content, index) =>
          content != null && (
            <span
              key={index}
              className="ds:block ds:whitespace-pre-wrap"
              style={textStyle({
                typography: lines[index][0],
                fontWeight: lines[index][1],
                color: `var(--ds-${lines[index][2]})`,
              })}
            >
              {content}
            </span>
          ),
      )}
    </span>
  );
}
