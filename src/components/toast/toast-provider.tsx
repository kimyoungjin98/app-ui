import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import * as Primitive from '@radix-ui/react-toast';
import { useThemePortal } from '../../theme/theme-context';

export type ToastOptions = { tone?: 'info' | 'success' | 'error' };

type Notice = { id: number; message: string; tone: NonNullable<ToastOptions['tone']> };

type ToastContextValue = { notify: (message: string, options?: ToastOptions) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast requires a ToastProvider.');
  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const portal = useThemePortal();

  const nextId = useRef(0);

  const [notices, setNotices] = useState<Notice[]>([]);

  const notify = useCallback((message: string, options?: ToastOptions) => {
    const id = nextId.current++;
    setNotices((current) => [...current, { id, message, tone: options?.tone ?? 'info' }]);
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      <Primitive.Provider label="알림" duration={5000} swipeDirection="right">
        {children}
        {notices.map((notice) => (
          <Primitive.Root
            key={notice.id}
            type={notice.tone === 'error' ? 'foreground' : 'background'}
            onOpenChange={(open) => {
              if (!open) setNotices((current) => current.filter((item) => item.id !== notice.id));
            }}
            className="ds:flex ds:items-center ds:gap-3 ds:rounded-lg ds:border ds:border-solid ds:border-border ds:bg-surface ds:p-4 ds:text-content ds:shadow-overlay"
          >
            <span
              aria-hidden="true"
              className={`ds:flex ds:size-7 ds:shrink-0 ds:items-center ds:justify-center ds:rounded-full ds:text-sm ${notice.tone === 'error' ? 'ds:bg-danger-soft ds:text-danger' : 'ds:bg-success-soft ds:text-success'}`}
            >
              {notice.tone === 'error' ? '!' : '✓'}
            </span>
            <Primitive.Title className="ds:min-w-0 ds:flex-1 ds:text-sm ds:font-medium ds:leading-6 ds:break-words">
              {notice.message}
            </Primitive.Title>
            <Primitive.Close
              aria-label="알림 닫기"
              className="ds:flex ds:size-11 ds:shrink-0 ds:items-center ds:justify-center ds:rounded-md ds:border-0 ds:bg-transparent ds:text-muted"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="m6 6 12 12M6 18 18 6" />
              </svg>
            </Primitive.Close>
          </Primitive.Root>
        ))}
        {portal &&
          createPortal(
            <Primitive.Viewport
              label="알림 ({hotkey})"
              className="ds:fixed ds:right-4 ds:bottom-[max(16px,env(safe-area-inset-bottom))] ds:z-(--ds-layer-toast) ds:m-0 ds:flex ds:max-h-[85vh] ds:w-[min(380px,calc(100vw-32px))] ds:list-none ds:flex-col ds:gap-3 ds:overflow-y-auto ds:p-0"
            />,
            portal,
          )}
      </Primitive.Provider>
    </ToastContext.Provider>
  );
}
