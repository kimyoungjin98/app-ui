import { dialogStyles } from "./dialog.styles";
import {
  createContext,
  useContext,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import * as Primitive from "@radix-ui/react-dialog";
import { useThemePortal } from "../../theme/theme-context";
import { IconButton } from "../button/icon-button";
export type DialogProps = {
  trigger: ReactElement;
  title: string;
  description?: string;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};
/** The header slot left of the close button. Content anywhere inside the dialog fills it through DialogActions. */
const HeaderActionsContext = createContext<HTMLElement | null>(null);

/**
 * Renders children (for example a more button) in the custom `Dialog` header, left of the close button.
 * Works from anywhere inside the dialog content; renders nothing outside a Dialog.
 */
export function DialogActions({ children }: { children: ReactNode }) {
  const slot = useContext(HeaderActionsContext);
  return slot ? createPortal(children, slot) : null;
}

export function Dialog({
  trigger,
  title,
  description,
  children,
  ...props
}: DialogProps) {
  const portal = useThemePortal();
  const [actionsSlot, setActionsSlot] = useState<HTMLElement | null>(null);
  return (
    <Primitive.Root {...props}>
      <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>
      {portal && (
        <Primitive.Portal container={portal}>
          <Primitive.Overlay className={dialogStyles.overlay}>
            <Primitive.Content
              className={`${dialogStyles.content} ${dialogStyles.custom}`}
              {...(description ? {} : { "aria-describedby": undefined })}
            >
              <div className={dialogStyles.header}>
                <div>
                  <Primitive.Title className="ds:m-0 ds:text-xl ds:font-bold ds:leading-8">
                    {title}
                  </Primitive.Title>
                  {description && (
                    <Primitive.Description className="ds:mt-2 ds:mb-0 ds:text-sm ds:leading-6 ds:text-muted">
                      {description}
                    </Primitive.Description>
                  )}
                </div>
                <div className={dialogStyles.headerActions}>
                  <div ref={setActionsSlot} className="ds:contents" />
                  <Primitive.Close asChild>
                    <IconButton
                      aria-label="닫기"
                      size="small"
                      className="ds-dialog__close"
                    >
                      <svg
                        aria-hidden="true"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="m6 6 12 12M6 18 18 6" />
                      </svg>
                    </IconButton>
                  </Primitive.Close>
                </div>
              </div>
              <HeaderActionsContext.Provider value={actionsSlot}>
                {children}
              </HeaderActionsContext.Provider>
            </Primitive.Content>
          </Primitive.Overlay>
        </Primitive.Portal>
      )}
    </Primitive.Root>
  );
}
