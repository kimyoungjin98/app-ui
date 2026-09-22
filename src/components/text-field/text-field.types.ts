import type { ComponentPropsWithRef, ReactNode } from 'react';

export type TextFieldVariant = 'box' | 'line' | 'big' | 'hero';

export type TextFieldProps = Omit<ComponentPropsWithRef<'input'>, 'prefix'> & {
  /**
   * 텍스트 필드 라벨
   */
  label?: string;

  /**
   * 텍스트 필드의 스타일 변형을 지정합니다.
   * box: 테두리가 있는 일반적인 텍스트 필드 스타일
   * line: 하단에만 테두리가 있는 텍스트 필드 스타일
   * big: box 스타일보다 큰 텍스트 필드 스타일
   * hero: box 스타일보다 더 큰 텍스트 필드 스타일
   */
  variant?: TextFieldVariant;

  /**
   * 라벨 표시 옵션을 지정합니다.
   * appear: 라벨이 입력값이 없을 때 사라지고, 입력값이 있을 때 나타납니다.
   * sustain: 라벨이 항상 나타납니다.
   */
  labelOption?: 'appear' | 'sustain';

  /**
   * 텍스트 필드의 하단에 표시되는 도움말 텍스트입니다.
   */
  help?: ReactNode;

  /**
   * 텍스트 필드에 오류 상태를 표시할지 여부를 지정합니다.
   */
  hasError?: boolean;

  /**
   * 텍스트 필드의 접두사 텍스트를 지정합니다.
   */
  prefix?: ReactNode;

  /**
   * 텍스트 필드의 접미사 텍스트를 지정합니다.
   */
  suffix?: string;

  /**
   * 텍스트 필드의 오른쪽에 표시되는 요소를 지정합니다.
   */
  right?: ReactNode;

  /**
   * 텍스트 필드의 상단 여백을 지정합니다.
   */
  paddingTop?: string | number;

  /**
   * 텍스트 필드의 하단 여백을 지정합니다.
   */
  paddingBottom?: string | number;

  /**
   * 텍스트 필드의 입력값을 변환하는 함수를 지정합니다.
   */
  format?: { transform: (value: string) => string; reset?: (formattedValue: string) => string };

  /**
   * 텍스트 필드의 오류 메시지를 지정합니다.
   */
  error?: string;
};
