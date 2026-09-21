import { Button, type NativeButtonProps } from './button';
import { buttonParts } from './button.styles';
import { cn } from '../../utils/cn';

export type IconButtonProps = Omit<NativeButtonProps, 'aria-label'> & { 'aria-label': string };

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
      className={cn(buttonParts.icon, className, 'ds:aspect-square')}
    />
  );
}
