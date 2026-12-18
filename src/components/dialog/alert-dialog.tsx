import { dialogStyles } from "./dialog.styles";
import { Description, Title } from "@radix-ui/react-dialog";
import { Button, type NativeButtonProps } from "../button/button";
import { MessageDialog, type AlertDialogProps } from "./message-dialog";

export function AlertDialog({ alertButton, ...props }: AlertDialogProps) {
  return <MessageDialog {...props}>{alertButton}</MessageDialog>;
}

function AlertButton({
  className = "",
  variant = "solid",
  ...props
}: NativeButtonProps) {
  return (
    <Button
      {...props}
      type="button"
      className={`${dialogStyles.alertButton} ${className}`}
    />
  );
}

AlertDialog.Title = Title;
AlertDialog.Description = Description;
AlertDialog.AlertButton = AlertButton;
