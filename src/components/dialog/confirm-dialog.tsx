import { Description, Title } from '@radix-ui/react-dialog';
import { MessageDialog, type ConfirmDialogProps } from './message-dialog';
import { Button, type ButtonProps } from '../button/button';

export function ConfirmDialog({ cancelButton, confirmButton, ...props }: ConfirmDialogProps) {
  return (
    <MessageDialog {...props}>
      {cancelButton}
      {confirmButton}
    </MessageDialog>
  );
}

function CancelButton(props: ButtonProps) {
  return <Button tone="neutral" variant="soft" {...props} />;
}
function ConfirmButton(props: ButtonProps) {
  return <Button {...props} />;
}

ConfirmDialog.Title = Title;
ConfirmDialog.Description = Description;
ConfirmDialog.CancelButton = CancelButton;
ConfirmDialog.ConfirmButton = ConfirmButton;
