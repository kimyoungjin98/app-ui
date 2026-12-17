import { toastStyles } from './toast.styles';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import * as Primitive from '@radix-ui/react-toast';
import { useThemePortal } from '../../theme/theme-context';

export type ToastProps = {
  open: boolean;
  position: 'top' | 'bottom';
  text: string;
  leftAddon?: ReactNode;
  button?: ReactNode;
  higherThanCTA?: boolean;
  duration?: number;
  /** Dark liquid glass surface instead of the solid toast color. */
  glass?: boolean;
  onClose?: () => void;
  onExited?: () => void;
  'aria-live'?: 'polite' | 'assertive';
};

export type ToastButtonProps = { children: string; onClick?: () => void };

function ToastButton({ children, onClick }: ToastButtonProps) {
  return (
    <button type="button" className={toastStyles.button} onClick={onClick}>
      {children}
    </button>
  );
}

export function Toast({
  open,
  position,
  text,
  leftAddon,
  button,
  higherThanCTA = false,
  duration,
  glass = false,
  onClose,
  onExited,
  'aria-live': ariaLive = 'polite',
}: ToastProps) {
  const portal = useThemePortal();
  const wasOpen = useRef(open);
  const closeNotified = useRef(false);

  useEffect(() => {
    if (open) closeNotified.current = false;
    if (wasOpen.current && !open) {
      if (!closeNotified.current) onClose?.();
      const duration = portal
        ? getComputedStyle(portal.closest('[data-ds-root]') ?? portal)
            .getPropertyValue('--ds-duration')
            .trim()
        : '';
      const match = /^(\d+(?:\.\d+)?)(ms|s)$/.exec(duration);
      const exitMs = match ? Number(match[1]) * (match[2] === 's' ? 1000 : 1) : 160;
      const exitTimer = window.setTimeout(() => onExited?.(), exitMs);
      wasOpen.current = open;
      return () => window.clearTimeout(exitTimer);
    }
    wasOpen.current = open;
  }, [open, onClose, onExited, portal]);

  function notifyClose() {
    if (closeNotified.current) return;
    closeNotified.current = true;
    onClose?.();
  }

  return (
    <Primitive.Provider swipeDirection={position === 'top' ? 'up' : 'down'}>
      <Primitive.Root
        open={open}
        duration={duration ?? (button && position === 'bottom' ? 5000 : 3000)}
        type={ariaLive === 'assertive' ? 'foreground' : 'background'}
        aria-live={ariaLive}
        data-position={position}
        data-higher-than-cta={position === 'bottom' && higherThanCTA ? '' : undefined}
        data-glass={glass ? '' : undefined}
        className={`${toastStyles.content} ${glass ? toastStyles.surfaces.glass : toastStyles.surfaces.solid}`}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) notifyClose();
        }}
        // 토스트를 누르면 바로 닫는다. 액션 버튼은 자기 동작만 실행한다
        onClick={(event) => {
          if (!(event.target as Element).closest('button')) notifyClose();
        }}
      >
        {leftAddon && <span className={toastStyles.addon}>{leftAddon}</span>}
        <Primitive.Title className={toastStyles.text}>{text}</Primitive.Title>
        {position === 'bottom' && button}
      </Primitive.Root>
      {portal &&
        createPortal(
          <Primitive.Viewport
            label="알림 ({hotkey})"
            data-position={position}
            data-higher-than-cta={position === 'bottom' && higherThanCTA ? '' : undefined}
            className={`${toastStyles.viewport} ${position === 'top' ? toastStyles.top : higherThanCTA ? toastStyles.aboveCTA : toastStyles.bottom}`}
          />,
          portal,
        )}
    </Primitive.Provider>
  );
}

Toast.Button = ToastButton;
