import type { TextFieldVariant } from './text-field.types';

const root = 'ds-text-field ds:group/field ds:min-w-0 ds:py-4 ds:text-field-text transition-all';
const control =
  'ds-text-field__control ds:flex ds:items-center ds:gap-2 ds:min-w-0 ds:w-full ds:text-inherit ds:transition-field ds:duration-160';
const variants = {
  box: 'ds:border-0 ds:border-solid ds:rounded-field ds:py-3.5 ds:px-4 ds:bg-field-background ds:text-field-input ds:leading-field-input ds:font-normal',
  line: 'ds:border-0 ds:rounded-none ds:bg-transparent ds:p-0 ds:border-b-2 ds:border-solid ds:pb-1 ds:text-field-line ds:leading-field-line ds:font-semibold',
  big: 'ds:border-0 ds:rounded-none ds:bg-transparent ds:p-0 ds:border-b-2 ds:border-solid ds:pb-1 ds:text-3xl ds:leading-10 ds:font-semibold',
  hero: 'ds:border-0 ds:rounded-none ds:bg-transparent ds:p-0 ds:text-3xl ds:leading-10 ds:font-semibold',
};
export function textFieldStyles(variant: TextFieldVariant, disabled = false, invalid = false) {
  return {
    root: `${root} ${disabled ? 'ds:field-disabled' : ''}`,
    label: `ds-text-field__label ds:block ds:m-0 ds:px-6 ds:pt-0 ds:pb-1.5 ds:text-caption ds:leading-caption ds:font-normal ${invalid ? 'ds:text-field-error' : 'ds:group-focus-within/field:text-primary'}`,
    body: `ds-text-field__body ${variant === 'box' ? 'ds:px-5' : 'ds:px-6'}`,
    control: `${control} ${variants[variant]} ${
      invalid
        ? 'ds:bg-field-error/10 ds:focus-within:bg-field-error/10'
        : variant === 'box'
          ? 'ds:focus-within:bg-field-focus'
          : 'ds:border-field-rule ds:focus-within:border-primary'
    } ${variant === 'box' ? (disabled ? 'ds:bg-border!' : 'ds:focus-within:bg-field-focus') : ''}`,
  };
}
export const textFieldParts = {
  input:
    'ds-text-field__input ds:w-full ds:min-w-0 ds:flex-1 ds:m-0 ds:border-0 ds:rounded-none ds:p-0 ds:bg-transparent ds:text-inherit ds:font-inherit ds:focus-visible:outline-none! ds:placeholder:text-field-placeholder ds:placeholder:opacity-100',
  affix: 'ds-text-field__affix ds:shrink-0',
  right: 'ds-text-field__right ds:shrink-0 ds:flex ds:items-center ds:text-sm ds:leading-5',
  placeholder: 'ds-text-field__placeholder ds:text-field-placeholder ds:opacity-100',
  button:
    'ds-text-field__button ds:justify-between ds:text-left ds:font-family-inherit ds:direct-svg:shrink-0 ds:direct-svg:text-field-placeholder',
  action:
    'ds-text-field__action ds:flex ds:items-center ds:justify-center ds:size-6 ds:p-0 ds:border-0 ds:bg-transparent ds:text-field-placeholder',
  help: 'ds-text-field__help ds:block ds:m-0 ds:px-6 ds:pt-1.5 ds:pb-0 ds:text-caption ds:leading-caption ds:font-normal',
};
