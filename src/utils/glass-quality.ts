type MemoryNavigator = Navigator & { deviceMemory?: number };

/**
 * Low-end devices get a lighter glass: smaller blur and no lens refraction. The only signal used is
 * `navigator.deviceMemory` (Chromium, rounded down, capped at 8), so Safari and iOS, which do not
 * expose it and run backdrop-filter efficiently, always keep full glass.
 */
export function prefersLiteGlass() {
  if (typeof navigator === 'undefined') {
    return false;
  }
  const memory = (navigator as MemoryNavigator).deviceMemory;
  return typeof memory === 'number' && memory <= 4;
}
