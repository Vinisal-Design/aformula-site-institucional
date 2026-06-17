import { type SVGProps } from "react";

// Ícones de linha (stroke 1.6), herdam currentColor. viewBox 24.
const paths: Record<string, JSX.Element> = {
  flask: (
    <>
      <path d="M9 3h6M10 3v6.5L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9.5V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 4 13C4 7 9 3 20 3c0 11-4 16-9 16Z" />
      <path d="M4 21c3-6 7-9 12-10" />
    </>
  ),
  mortar: (
    <>
      <path d="M4 10h16M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" />
      <path d="M14 4l4 4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6Z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  microscope: (
    <>
      <path d="M6 18h10M9 18a5 5 0 1 0 6-8" />
      <path d="M11 4l3 1.5-3 6-3-1.5zM9 13l2 1" />
    </>
  ),
  paw: (
    <>
      <circle cx="6" cy="11" r="1.7" /><circle cx="10" cy="7" r="1.7" />
      <circle cx="14" cy="7" r="1.7" /><circle cx="18" cy="11" r="1.7" />
      <path d="M12 12c-2.5 0-4.5 2-4.5 4.2C7.5 18 9 19 12 19s4.5-1 4.5-2.8C16.5 14 14.5 12 12 12Z" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-7-4.5-9.5-9C1 8 2.5 4.5 6 4.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.5 0 5 3.5 3.5 6.5C19 15.5 12 20 12 20Z" />
      <path d="M5 12h3l1.5-2.5L12 14l1.5-3 1 1.5H19" />
    </>
  ),
  capsule: (
    <>
      <rect x="3.5" y="8" width="17" height="8" rx="4" transform="rotate(-30 12 12)" />
      <path d="M9 7l6 10" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3s6 6.5 6 10.5A6 6 0 1 1 6 13.5C6 9.5 12 3 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  sparkle: (
    <path d="M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3Z" />
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5 7.5 21l4.5-2.5L16.5 21 15 13.5M12 7l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2L8.1 9.1l2-.3Z" />
    </>
  ),
  store: (
    <>
      <path d="M4 9l1-4h14l1 4M4 9v11h16V9M4 9h16M9 20v-6h6v6" />
      <path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  quote: (
    <path d="M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a2 2 0 0 1-2 2H5m14-12h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a2 2 0 0 1-2 2h0" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M5 12l4.5 4.5L19 7" />,
  beaker: (
    <>
      <path d="M8 3h8M9 3v5l-4 9a2 2 0 0 0 1.8 2.9h10.4A2 2 0 0 0 19 17l-4-9V3" />
      <circle cx="10" cy="15" r="1" /><circle cx="14" cy="13" r="1" />
    </>
  ),
  bone: (
    <path d="M7 9a2.2 2.2 0 1 0-1.8-3.3A2.2 2.2 0 1 0 5.5 9l5.5 5.5a2.2 2.2 0 1 0 .3 3.6 2.2 2.2 0 1 0 3.6.3L9.5 13" />
  ),
};

export type IconName = keyof typeof paths;

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

export function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
