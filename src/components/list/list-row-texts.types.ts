import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ParagraphWeight, Typography } from '../typhography/paragraph';

export type ListRowTextType =
  | `1RowType${'A' | 'B' | 'C'}`
  | `${'2' | '3'}RowType${'A' | 'B' | 'C' | 'D' | 'E' | 'F'}`
  | `Right${'1' | '2'}RowType${'A' | 'B' | 'C' | 'D' | 'E'}`;

export type ListRowTextsProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
  type: ListRowTextType;
  top?: ReactNode;
  middle?: ReactNode;
  bottom?: ReactNode;
  marginTop?: number;
};

type TextSpec = [Typography, ParagraphWeight, 'content' | 'muted'];

// Each preset keeps the hierarchy explicit; custom React nodes remain supported.
const main: TextSpec = ['t5', 'medium', 'content'];
const small: TextSpec = ['t6', 'regular', 'content'];
const muted: TextSpec = ['t6', 'regular', 'muted'];
const caption: TextSpec = ['t7', 'regular', 'muted'];
const strong: TextSpec = ['t5', 'bold', 'content'];

export const presets: Record<ListRowTextType, TextSpec[]> = {
  '1RowTypeA': [main],
  '1RowTypeB': [small],
  '1RowTypeC': [strong],
  '2RowTypeA': [main, muted],
  '2RowTypeB': [main, caption],
  '2RowTypeC': [small, caption],
  '2RowTypeD': [muted, main],
  '2RowTypeE': [caption, main],
  '2RowTypeF': [caption, strong],
  '3RowTypeA': [main, muted, caption],
  '3RowTypeB': [strong, muted, caption],
  '3RowTypeC': [caption, main, muted],
  '3RowTypeD': [muted, main, caption],
  '3RowTypeE': [caption, strong, muted],
  '3RowTypeF': [caption, main, caption],
  Right1RowTypeA: [main],
  Right1RowTypeB: [small],
  Right1RowTypeC: [muted],
  Right1RowTypeD: [caption],
  Right1RowTypeE: [strong],
  Right2RowTypeA: [main, muted],
  Right2RowTypeB: [main, caption],
  Right2RowTypeC: [small, caption],
  Right2RowTypeD: [caption, main],
  Right2RowTypeE: [strong, caption],
};
