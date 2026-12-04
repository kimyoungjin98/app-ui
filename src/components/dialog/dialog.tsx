import { dialogStyles } from "./dialog.styles";
import type { ReactElement, ReactNode } from "react";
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
export function Dialog({
  trigger,
  title,
  description,
  children,
  ...props
}: DialogProps) {
  const portal = useThemePortal();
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
              <div className="ds:mb-4 ds:flex ds:items-start ds:justify-between ds:gap-3">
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
                <Primitive.Close asChild>
                  <IconButton aria-label="닫기" size="small">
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
              {children}
            </Primitive.Content>
          </Primitive.Overlay>
        </Primitive.Portal>
      )}
    </Primitive.Root>
  );
}
