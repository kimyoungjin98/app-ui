import { Description, Title } from "@radix-ui/react-dialog";
import { MessageDialog, type ConfirmDialogProps } from "./message-dialog";
import { Button, type NativeButtonProps } from "../button/button";

export function ConfirmDialog({
  cancelButton,
  confirmButton,
  ...props
}: ConfirmDialogProps) {
  return (
    <MessageDialog {...props}>
      {cancelButton}
      {confirmButton}
    </MessageDialog>
  );
}

function CancelButton(props: NativeButtonProps) {
  return <Button tone="neutral" variant="soft" {...props} />;
}
function ConfirmButton(props: NativeButtonProps) {
  return <Button {...props} />;
}

ConfirmDialog.Title = Title;
ConfirmDialog.Description = Description;
ConfirmDialog.CancelButton = CancelButton;
ConfirmDialog.ConfirmButton = ConfirmButton;
