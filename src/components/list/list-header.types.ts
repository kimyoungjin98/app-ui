import type { ComponentPropsWithRef } from 'react';
import type { ParagraphProps } from '../typhography/paragraph';
import type { SelectorProps, TextButtonProps } from '../controls/text-controls';

export type ListHeaderTitleParagraphProps = Omit<ParagraphProps, 'typography' | 'fontWeight'> & {
  typography: 't7' | 't5' | 't4';
  fontWeight: 'regular' | 'medium' | 'bold';
};

export type ListHeaderDescriptionParagraphProps = ParagraphProps;

export type ListHeaderTitleSelectorProps = Omit<SelectorProps, 'typography'> & {
  typography: 't7' | 't5' | 't4';
};

export type ListHeaderTitleTextButtonProps = Omit<TextButtonProps, 'size'> & {
  size: 'xsmall' | 'medium' | 'large';
};

export type ListHeaderRightTextProps = Omit<ParagraphProps, 'typography'> & {
  typography: 't6' | 't7';
};

export type ListHeaderRightArrowProps = Omit<ComponentPropsWithRef<'button'>, 'color'> & {
  typography: 't6' | 't7';
  color?: string;
  textColor?: string;
};
