import { useState } from 'react';
import { textFieldParts } from './text-field.styles';
import { TextField } from './text-field';
import type { TextFieldProps } from './text-field.types';

export type TextFieldPasswordProps = Omit<TextFieldProps, 'right'> & {
  onVisibilityChange?: (visible: boolean) => void;
};

export function TextFieldPassword({
  onVisibilityChange,
  type: _type,
  ...props
}: TextFieldPasswordProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      right={
        <button
          type="button"
          aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
          disabled={props.disabled}
          onClick={() => {
            const nextVisible = !visible;
            setVisible(nextVisible);
            onVisibilityChange?.(nextVisible);
          }}
          style={textFieldParts.passwordAction}
        >
          {visible ? '숨기기' : '보기'}
        </button>
      }
    />
  );
}
