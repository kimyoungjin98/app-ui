import { Button, type NativeButtonProps } from './button';
import { buttonParts } from './button.styles';
import { cn } from '../../utils/cn';

export type IconButtonProps = Omit<NativeButtonProps, 'aria-label'> & { 'aria-label': string };

export function IconButton({
  className = '',
  variant = 'ghost',
  tone = 'neutral',
  size,
  ...props
}: IconButtonProps) {
  const glass = variant === 'glass' || variant === 'glass-prominent';
  return (
    <Button
      {...props}
      variant={variant}
      tone={tone}
      size={size}
      className={cn(
        buttonParts.icon,
        // A floating glass icon button is a 44px circle unless a size is given.
        glass && 'ds:rounded-full',
        glass && size == null && 'ds:size-11!',
        className,
        'ds:aspect-square',
      )}
    />
  );
}
