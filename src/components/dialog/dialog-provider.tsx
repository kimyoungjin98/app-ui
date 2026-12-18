import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertDialog } from "./alert-dialog";
import { ConfirmDialog } from "./confirm-dialog";
import type { MessageDialogProps } from "./message-dialog";

type DialogOptions = Pick<
  MessageDialogProps,
  "description" | "closeOnDimmerClick" | "closeOnBackEvent"
> & { title: ReactNode };

export type DialogAlertOptions = DialogOptions & { buttonText?: string };
export type DialogConfirmOptions = DialogOptions & {
  confirmText?: string;
  cancelText?: string;
};
export type DialogContextValue = {
  alert: (options: DialogAlertOptions) => Promise<void>;
  confirm: (options: DialogConfirmOptions) => Promise<boolean>;
  close: () => void;
};

type Request = {
  id: number;
  kind: "alert" | "confirm";
  options: DialogAlertOptions & DialogConfirmOptions;
  resolve: (confirmed: boolean) => void;
  result?: boolean;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export function useDialog(): DialogContextValue {
  const context = useContext(DialogContext);
  if (!context) throw new Error("useDialog requires a DialogProvider.");
  return context;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  const requests = useRef<Request[]>([]);
  const nextId = useRef(0);
  const mounted = useRef(true);
  const [active, setActive] = useState<Request | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      requests.current.splice(0).forEach((request) => request.resolve(false));
    };
  }, []);

  const enqueue = useCallback(
    (kind: Request["kind"], options: Request["options"]) => {
      if (!mounted.current) return Promise.resolve(false);
      return new Promise<boolean>((resolve) => {
        const request: Request = {
          id: nextId.current++,
          kind,
          options,
          resolve,
        };
        requests.current.push(request);
        if (requests.current.length === 1) setActive(request);
      });
    },
    [],
  );

  const dismiss = useCallback((id: number, confirmed: boolean) => {
    const current = requests.current[0];
    if (!current || current.id !== id || current.result !== undefined) return;
    current.result = confirmed;
    setActive({ ...current });
  }, []);

  const finish = useCallback((id: number) => {
    const current = requests.current[0];
    if (!current || current.id !== id || current.result === undefined) return;
    requests.current.shift();
    setActive(requests.current[0] ?? null);
    current.resolve(current.result);
  }, []);

  const value = useMemo<DialogContextValue>(
    () => ({
      alert: async (options) => {
        await enqueue("alert", options);
      },
      confirm: (options) => enqueue("confirm", options),
      close: () => {
        const current = requests.current[0];
        if (current) dismiss(current.id, false);
      },
    }),
    [enqueue, dismiss],
  );

  const shared = active
    ? {
        open: active.result === undefined,
        title: active.options.title,
        description: active.options.description,
        closeOnDimmerClick: active.options.closeOnDimmerClick,
        closeOnBackEvent: active.options.closeOnBackEvent,
        onClose: () => dismiss(active.id, false),
        onExited: () => finish(active.id),
      }
    : null;

  return (
    <DialogContext.Provider value={value}>
      {children}
      {active &&
        shared &&
        (active.kind === "alert" ? (
          <AlertDialog
            key={active.id}
            {...shared}
            alertButton={
              <AlertDialog.AlertButton onClick={() => dismiss(active.id, true)}>
                {active.options.buttonText ?? "확인"}
              </AlertDialog.AlertButton>
            }
          />
        ) : (
          <ConfirmDialog
            key={active.id}
            {...shared}
            cancelButton={
              <ConfirmDialog.CancelButton
                onClick={() => dismiss(active.id, false)}
              >
                {active.options.cancelText ?? "취소"}
              </ConfirmDialog.CancelButton>
            }
            confirmButton={
              <ConfirmDialog.ConfirmButton
                onClick={() => dismiss(active.id, true)}
              >
                {active.options.confirmText ?? "확인"}
              </ConfirmDialog.ConfirmButton>
            }
          />
        ))}
    </DialogContext.Provider>
  );
}
