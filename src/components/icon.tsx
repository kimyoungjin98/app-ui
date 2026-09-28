import type { CSSProperties } from 'react';

export type IconName = string;

export interface IconProps {
  name: IconName;
  className?: string;
}

export const Icon = ({ name, className = 'ds:size-4' }: IconProps) => {
  const separatorIndex = name.indexOf(':');

  if (separatorIndex === -1) {
    console.warn(`[Icon] Invalid Iconify icon name: "${name}"`);
    return null;
  }

  const prefix = name.slice(0, separatorIndex);
  const iconName = name.slice(separatorIndex + 1);

  const src = `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(iconName)}.svg`;

  return (
    <span
      aria-hidden="true"
      className={`
    ds:inline-block
    ds:bg-current
    ds:[mask-image:var(--icon-url)]
    ds:[mask-repeat:no-repeat]
    ds:[mask-position:center]
    ds:[mask-size:contain]
    ds:[-webkit-mask-image:var(--icon-url)]
    ds:[-webkit-mask-repeat:no-repeat]
    ds:[-webkit-mask-position:center]
    ds:[-webkit-mask-size:contain]
    ${className}
  `}
      style={
        {
          '--icon-url': `url("${src}")`,
        } as CSSProperties
      }
    />
  );
};

export default Icon;
