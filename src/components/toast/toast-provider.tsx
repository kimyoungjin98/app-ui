import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Toast } from './toast';

export type ToastOptions = {
  tone?: 'info' | 'success' | 'error';
  /** Overrides the ToastProvider `glass` default for this toast. */
  glass?: boolean;
};

export type ToastProviderProps = {
  children: ReactNode;
  /** Shows every toast on a dark liquid glass surface unless notify sets `glass`. */
  glass?: boolean;
};

type Notice = {
  id: number;
  message: string;
  tone: NonNullable<ToastOptions['tone']>;
  glass?: boolean;
  open: boolean;
};

type ToastContextValue = { notify: (message: string, options?: ToastOptions) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast requires a ToastProvider.');
  return context;
}

export function ToastProvider({ children, glass = false }: ToastProviderProps) {
  const nextId = useRef(0);
  const [notice, setNotice] = useState<Notice | null>(null);

  const notify = useCallback((message: string, options?: ToastOptions) => {
    const id = nextId.current++;
    setNotice({ id, message, tone: options?.tone ?? 'info', glass: options?.glass, open: true });
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {notice && (
        <Toast
          key={notice.id}
          open={notice.open}
          position="bottom"
          text={notice.message}
          glass={notice.glass ?? glass}
          aria-live={notice.tone === 'error' ? 'assertive' : 'polite'}
          leftAddon={
            notice.tone !== 'info' ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle
                  cx="10"
                  cy="10"
                  r="9"
                  fill={notice.tone === 'error' ? '#ff9ba7' : '#86dcaf'}
                />
                <path
                  d={notice.tone === 'error' ? 'M10 5v6m0 2v2' : 'm6 10 3 3 5-6'}
                  stroke="#333d4b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : undefined
          }
          onClose={() => {
            setNotice((current) =>
              current?.id === notice.id && current.open ? { ...current, open: false } : current,
            );
          }}
        />
      )}
    </ToastContext.Provider>
  );
}
