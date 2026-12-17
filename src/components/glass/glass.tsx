import {
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type Ref,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';

export type GlassProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'header' | 'nav' | 'footer' | 'aside' | 'section';
  ref?: Ref<HTMLElement>;
  /** Chromium only: bends the backdrop with an SVG displacement filter. Other engines keep plain glass. */
  refraction?: boolean;
};

type UADataNavigator = Navigator & { userAgentData?: { brands?: { brand: string }[] } };

// Safari and Firefox parse url() in backdrop-filter but do not render it, so CSS.supports alone
// is not enough. Chromium is the only engine that exposes userAgentData with a Chromium brand.
function supportsRefraction() {
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
    return false;
  }
  const brands = (navigator as UADataNavigator).userAgentData?.brands ?? [];
  return (
    brands.some(({ brand }) => brand === 'Chromium') &&
    CSS.supports('backdrop-filter', 'url(#ds-glass) blur(1px)')
  );
}

function RefractionFilter({ id }: { id: string }) {
  return createPortal(
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.008 0.012"
          numOctaves={2}
          seed={7}
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation={2} result="soft-noise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="soft-noise"
          scale={24}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>,
    document.body,
  );
}

export function Glass({
  as = 'div',
  refraction = false,
  className,
  style,
  ...props
}: GlassProps) {
  // The `as` union is all HTMLElement landmarks, so the HTMLElement ref fits each of them.
  const Element = as as ElementType;
  const filterId = `ds-glass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  // Decided after mount so the server render and the first client render match.
  const [refracting, setRefracting] = useState(false);

  useEffect(() => {
    setRefracting(refraction && supportsRefraction());
  }, [refraction]);

  return (
    <>
      <Element
        {...props}
        data-refraction={refracting ? '' : undefined}
        className={cn('ds-glass', className)}
        style={
          refracting
            ? ({ ...style, '--ds-glass-refraction': `url(#${filterId})` } as CSSProperties)
            : style
        }
      />
      {refracting && <RefractionFilter id={filterId} />}
    </>
  );
}
