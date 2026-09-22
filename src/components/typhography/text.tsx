import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { textStyle, type ParagraphOptions, type ParagraphWeight } from './paragraph.types';

export type TextProps = Omit<ComponentPropsWithRef<'span'>, 'color'> & ParagraphOptions;

const fontWeights: Record<ParagraphWeight, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

function getTextStyle({ typography, fontWeight, color }: ParagraphOptions): CSSProperties {
  if (typography) {
    return textStyle({ typography, fontWeight, color });
  }

  return {
    ...(fontWeight ? { fontWeight: fontWeights[fontWeight] } : {}),
    ...(color ? { color } : {}),
  };
}

export function Text({ typography, fontWeight, color, style, ...props }: TextProps) {
  const computedStyle = getTextStyle({ typography, fontWeight, color });
  const mergedStyle = { ...computedStyle, ...style };

  return <span {...props} style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined} />;
}
