import { cn } from '../../utils/cn';

const base = {
  viewport: cn(
    'ds-toast__viewport ds:fixed ds:z-toast ds:left-1/2 ds:flex ds:flex-col ds:gap-2',
    'ds:w-toast-width ds:max-h-toast-height ds:m-0 ds:p-0 ds:list-none ds:-translate-x-1/2',
  ),
  content: cn(
    'ds-toast ds:flex ds:items-center ds:gap-2.5 ds:min-h-12 ds:py-3 ds:px-4 ds:cursor-pointer',
    'ds:rounded-md ds:text-white ds:text-sm ds:leading-5',
    'ds:animate-toast-in ds:closed:animate-toast-out',
  ),
};

// Glass uses the .ds-glass background/shadow, so the solid utilities must not be added with it.
const surfaces = {
  solid: 'ds:bg-toast ds:shadow-toast',
  glass: 'ds-glass ds-toast--glass',
};

const positions = {
  top: 'ds:top-toast-top',
  bottom: 'ds:bottom-toast-bottom',
  aboveCTA: 'ds:bottom-toast-above-cta',
};

const parts = {
  addon: 'ds-toast__addon ds:flex ds:flex-none ds:items-center ds:justify-center',
  text: 'ds-toast__text ds:flex-1 ds:min-w-0 ds:wrap-anywhere',
  button: cn(
    'ds-toast__button ds:flex-none ds:min-w-11 ds:min-h-11 ds:py-0 ds:px-1',
    'ds:border-0 ds:bg-transparent ds:text-white ds:font-inherit ds:font-bold!',
  ),
};

export const toastStyles = { ...base, ...positions, ...parts, surfaces };
