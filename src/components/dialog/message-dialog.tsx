import { dialogStyles } from "./dialog.styles";
import * as Primitive from "@radix-ui/react-dialog";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ElementType,
  type ReactNode,
} from "react";
import { useThemePortal } from "../../theme/theme-context";

export type MessageDialogProps = {
  open?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  closeOnDimmerClick?: boolean;
  closeOnBackEvent?: boolean;
  onClose?: () => void;
  onEntered?: () => void;
  onExited?: () => void;
  portalContainer?: HTMLElement | null;
};
export type AlertDialogProps = MessageDialogProps & { alertButton?: ReactNode };
export type ConfirmDialogProps = MessageDialogProps & {
  cancelButton?: ReactNode;
  confirmButton?: ReactNode;
};
export type DialogTextProps = ComponentPropsWithRef<"div"> & {
  as?: ElementType;
  color?: string;
  fontWeight?: "regular" | "medium" | "semibold" | "bold";
};

export function MessageDialog({
  open = false,
  title,
  description,
  closeOnDimmerClick = true,
  closeOnBackEvent = true,
  onClose,
  onEntered,
  onExited,
  portalContainer,
  children,
}: MessageDialogProps & { children: ReactNode }) {
  const themePortal = useThemePortal();
  const container = portalContainer ?? themePortal;
  const opener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  const callbacks = useRef({ onClose, onEntered, onExited });
  callbacks.current = { onClose, onEntered, onExited };
  const [wiggle, setWiggle] = useState(false);

  useEffect(() => {
    if (!container || (!open && !wasOpen.current)) return;

    wasOpen.current = open;

    const raw = getComputedStyle(
      container.closest("[data-ds-root]") ?? container,
    )
      .getPropertyValue("--ds-duration")
      .trim();

    const match = /^(\d+(?:\.\d+)?)(ms|s)$/.exec(raw);

    const duration = match
      ? Number(match[1]) * (match[2] === "s" ? 1000 : 1)
      : 160;

    const timer = window.setTimeout(() => {
      if (open) callbacks.current.onEntered?.();
      else callbacks.current.onExited?.();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [open, container]);

  useEffect(() => {
    if (!open || !closeOnBackEvent) return;

    const onBack = () => callbacks.current.onClose?.();

    window.addEventListener("popstate", onBack);

    return () => window.removeEventListener("popstate", onBack);
  }, [open, closeOnBackEvent]);

  return (
    <Primitive.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) callbacks.current.onClose?.();
      }}
    >
      {container && (
        <Primitive.Portal container={container}>
          <Primitive.Overlay className={dialogStyles.overlay}>
            <Primitive.Content
              role="alertdialog"
              className={`${dialogStyles.content} ${dialogStyles.message}`}
              data-wiggle={wiggle || undefined}
              onOpenAutoFocus={() => {
                opener.current =
                  document.activeElement instanceof HTMLElement
                    ? document.activeElement
                    : null;
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                if (opener.current?.isConnected) opener.current.focus();
              }}
              onEscapeKeyDown={(event) => {
                if (!closeOnBackEvent) event.preventDefault();
              }}
              onPointerDownOutside={(event) => {
                if (!closeOnDimmerClick) {
                  event.preventDefault();
                  setWiggle(true);
                }
              }}
              onAnimationEnd={(event) => {
                if (event.animationName === "ds-dialog-wiggle")
                  setWiggle(false);
              }}
              {...(description == null
                ? { "aria-describedby": undefined }
                : {})}
            >
              <div className={dialogStyles.copy}>
                <Primitive.Title asChild>
                  <div className={dialogStyles.title}>{title ?? "알림"}</div>
                </Primitive.Title>
                {description != null && (
                  <Primitive.Description asChild>
                    <div className={dialogStyles.description}>
                      {description}
                    </div>
                  </Primitive.Description>
                )}
              </div>
              <div className={dialogStyles.actions}>{children}</div>
            </Primitive.Content>
          </Primitive.Overlay>
        </Primitive.Portal>
      )}
    </Primitive.Root>
  );
}
