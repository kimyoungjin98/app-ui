import { Button, type ButtonProps } from './button';
export type IconButtonProps = Omit<ButtonProps, 'aria-label'> & { 'aria-label': string };
export function IconButton({
  className = '',
  variant = 'ghost',
  tone = 'neutral',
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      tone={tone}
      className={`ds:w-11 ds:shrink-0 ds:px-0! ${className}`}
    />
  );
}
