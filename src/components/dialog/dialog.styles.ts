import { cn } from "../../utils/cn";

const base = {
  overlay: cn(
    "ds-dialog__overlay ds:fixed ds:inset-0 ds:z-dialog ds:flex ds:items-center ds:justify-center",
    "ds:overflow-y-auto ds:px-6 ds:pt-dialog-safe-top ds:pb-dialog-safe-bottom",
    "ds:bg-dimmer ds:animate-dialog-dim-in ds:closed:animate-dialog-dim-out",
  ),
  content: cn(
    // Liquid glass surface; tint and shadow come from dialog.css, fallbacks from .ds-glass.
    "ds-dialog ds-glass ds:w-full ds:max-h-full ds:min-h-0 ds:rounded-dialog",
    "ds:text-content",
    "ds:animate-dialog-in ds:closed:animate-dialog-out ds:data-wiggle:animate-dialog-wiggle",
  ),
};

const variants = {
  custom: "ds-dialog--custom ds:max-w-md ds:p-6 ds:overflow-y-auto",
  message: "ds-dialog--message ds:max-w-dialog ds:flex ds:flex-col",
};

const parts = {
  // Sticky title row of custom dialogs; position and surface come from dialog.css.
  header:
    "ds-dialog__header ds:flex ds:items-start ds:justify-between ds:gap-3",
  // Buttons beside the title: DialogActions content, then the close button.
  headerActions:
    "ds-dialog__header-actions ds:flex ds:shrink-0 ds:items-center ds:gap-1",
  copy: "ds-dialog__copy ds:overflow-y-auto ds:px-6 ds:pt-7 ds:pb-5",
  title: cn(
    "ds-dialog__title ds:m-0 ds:text-xl ds:font-bold ds:leading-normal",
    "ds:whitespace-pre-wrap ds:wrap-anywhere",
  ),
  description: cn(
    "ds-dialog__description ds:m-0 ds:mt-3 ds:text-muted",
    "ds:text-body ds:font-medium ds:leading-description",
    "ds:whitespace-pre-wrap ds:wrap-anywhere",
  ),
  actions: cn(
    "ds-dialog__actions ds:flex ds:flex-wrap ds:gap-2 ds:shrink-0 ds:px-5 ds:pb-5 ds:pt-0",
    "ds:*:flex-auto ds:*:min-w-0 ds:*:max-w-full ds:*:wrap-anywhere ds:*:whitespace-normal",
  ),
  alertButton: cn(
    "ds-dialog__alert-button ds:border-0 ds:strong:rounded-md",
    "ds:strong:bg-transparent ds:strong:text-primary-text ds:strong:font-inherit",
    "ds:text-field-input! ds:font-bold! ds:disabled:opacity-45",
  ),
};

export const dialogStyles = { ...base, ...variants, ...parts };
