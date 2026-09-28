import type { CSSProperties } from 'react';
import type { TextFieldVariant } from './text-field.types';

type StyleData = CSSProperties & { [key: `--${string}`]: string | number | undefined };

const caption: CSSProperties = { fontSize: 13, lineHeight: 1.5, fontWeight: 400 };
const base = {
  root: { minWidth: 0, paddingBlock: 16, color: 'var(--ds-field-text)' },
  label: { ...caption, display: 'block', margin: 0, padding: '0 24px 6px' },
  control: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
    width: '100%',
    color: 'inherit',
    transitionProperty: 'background-color, border-color',
    transitionDuration: 'var(--ds-duration, 160ms)',
  },
} satisfies Record<string, CSSProperties>;

const underline: CSSProperties = {
  border: 0,
  borderRadius: 0,
  backgroundColor: 'transparent',
  padding: '0 0 4px',
  borderBottom: '2px solid var(--ds-field-line)',
  fontWeight: 600,
};
const variants = {
  box: {
    border: 0,
    borderRadius: 14,
    padding: '14px 16px',
    backgroundColor: 'var(--ds-field-background)',
    fontSize: 17,
    lineHeight: 1.5,
    fontWeight: 400,
  },
  line: { ...underline, fontSize: 22, lineHeight: 31 / 22 },
  big: { ...underline, fontSize: 30, lineHeight: 40 / 30 },
  hero: { ...underline, borderBottom: 0, padding: 0, fontSize: 30, lineHeight: 40 / 30 },
} satisfies Record<TextFieldVariant, CSSProperties>;

export function textFieldStyles(
  variant: TextFieldVariant,
  disabled = false,
  invalid = false,
  focused = false,
  search = false,
): Record<'root' | 'label' | 'body' | 'control', StyleData> {
  const isBox = variant === 'box';
  const root: StyleData = {
    ...base.root,
    ...(search ? { paddingBlock: 10 } : {}),
    ...(disabled
      ? {
          '--ds-field-text': 'var(--ds-field-disabled)',
          '--ds-field-placeholder': 'var(--ds-field-disabled)',
        }
      : {}),
  };
  return {
    root,
    label: {
      ...base.label,
      color: invalid ? 'var(--ds-field-error)' : focused ? 'var(--ds-focus)' : 'inherit',
    },
    body: { paddingInline: search ? 0 : isBox ? 20 : 24 },
    control: {
      ...base.control,
      ...variants[variant],
      ...(isBox
        ? {
            backgroundColor: disabled
              ? 'var(--ds-border)'
              : invalid
                ? 'color-mix(in oklab, var(--ds-field-error) 10%, transparent)'
                : focused
                  ? 'var(--ds-field-focus)'
                  : 'var(--ds-field-background)',
          }
        : {
            borderBottomColor: invalid
              ? 'var(--ds-field-error)'
              : focused
                ? 'var(--ds-focus)'
                : 'var(--ds-field-line)',
          }),
      ...(search ? { height: 54, paddingBlock: 0 } : {}),
    },
  } satisfies Record<string, StyleData>;
}

export const textFieldParts: Record<
  | 'input'
  | 'affix'
  | 'searchAffix'
  | 'right'
  | 'placeholder'
  | 'button'
  | 'action'
  | 'passwordAction'
  | 'help',
  CSSProperties
> = {
  input: {
    width: '100%',
    minWidth: 0,
    flex: 1,
    margin: 0,
    border: 0,
    borderRadius: 0,
    padding: 0,
    backgroundColor: 'transparent',
    color: 'inherit',
    font: 'inherit',
    outline: 'none',
  },
  affix: { flexShrink: 0 },
  searchAffix: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    color: 'var(--ds-field-placeholder)',
  },
  right: { flexShrink: 0, display: 'flex', alignItems: 'center', fontSize: 14, lineHeight: '20px' },
  placeholder: { color: 'var(--ds-field-placeholder)', opacity: 1 },
  button: { justifyContent: 'space-between', textAlign: 'left', fontFamily: 'inherit' },
  action: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    color: 'var(--ds-field-placeholder)',
  },
  passwordAction: {
    border: 0,
    backgroundColor: 'transparent',
    padding: '0 4px',
    fontSize: 14,
    color: 'var(--ds-muted)',
  },
  help: { ...caption, display: 'block', margin: 0, padding: '6px 24px 0' },
} satisfies Record<string, CSSProperties>;
