import type { CSSProperties } from 'react';

const typographyScale = {
  t1: [30, 40],
  st1: [29, 38],
  st2: [28, 37],
  st3: [27, 36],
  t2: [26, 35],
  st4: [25, 34],
  st5: [24, 33],
  st6: [23, 32],
  t3: [22, 31],
  st7: [21, 30],
  t4: [20, 29],
  st8: [19, 28],
  st9: [18, 27],
  t5: [17, 25.5],
  st10: [16, 24],
  t6: [15, 22.5],
  st11: [14, 21],
  t7: [13, 19.5],
  st12: [12, 18],
  st13: [11, 16.5],
} as const;

export type Typography = keyof typeof typographyScale;
export type ParagraphWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type ParagraphOptions = {
  typography?: Typography;
  fontWeight?: ParagraphWeight;
  color?: string;
};

export function textStyle({
  typography = 't5',
  fontWeight = 'regular',
  color,
}: ParagraphOptions): CSSProperties {
  const [fontSize, lineHeight] = typographyScale[typography];
  return {
    fontSize,
    lineHeight: `${lineHeight / fontSize}`,
    fontWeight: { regular: 400, medium: 500, semibold: 600, bold: 700 }[fontWeight],
    color,
  };
}
