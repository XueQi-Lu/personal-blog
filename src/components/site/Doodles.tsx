import type { SVGProps } from "react";

/**
 * Hand-drawn doodles used as paper decorations.
 * All shapes are inline SVG so nothing depends on external artwork.
 */

type DoodleProps = SVGProps<SVGSVGElement> & { className?: string };

function Svg({ className, children, ...rest }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function Star({ className, filled = true, ...rest }: DoodleProps & { filled?: boolean }) {
  return (
    <Svg className={className} {...rest}>
      <path
        d="M12 3.2 14.3 8.9 20.4 9.4 15.8 13.4 17.3 19.6 12 16.3 6.7 19.6 8.2 13.4 3.6 9.4 9.7 8.9Z"
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.9 : 0}
      />
    </Svg>
  );
}

export function Sparkle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M12 3.5c.7 4.2 1.8 5.3 6 6-4.2.7-5.3 1.8-6 6-.7-4.2-1.8-5.3-6-6 4.2-.7 5.3-1.8 6-6Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function Heart({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path
        d="M12 20s-7.4-4.6-7.4-9.4A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.4 2.4C19.4 15.4 12 20 12 20Z"
        fill="currentColor"
        fillOpacity={0.85}
      />
    </Svg>
  );
}

export function ArrowSquiggle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M3 15c3.4-6.4 6.2 4.2 9.6-2.4 1.4-2.4 2.6-2.2 4.6-3.4" />
      <path d="M14.4 6.8 17.6 9l-2.4 3.4" />
    </Svg>
  );
}

export function Paperclip({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M15.5 7.5 9.4 13.6a2.6 2.6 0 0 0 3.7 3.7l6.5-6.5a4.4 4.4 0 0 0-6.2-6.2l-6.6 6.6a6.2 6.2 0 0 0 8.8 8.8" />
    </Svg>
  );
}

export function Airplane({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M2.5 12.6 21 5.2l-6.2 14.2-3.3-5.3Z" />
      <path d="M11.5 14.1 8.4 21l1.4-5.6" />
      <path d="M2.5 12.6 11.5 14" />
    </Svg>
  );
}

export function CompassRose({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" strokeOpacity="0.4" />
      <path d="M12 5.5 14 12l-2 6.5L10 12Z" fill="currentColor" fillOpacity="0.25" />
    </Svg>
  );
}

export function SpeechBubble({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16h-6l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5Z" />
    </Svg>
  );
}

export function CatSilhouette({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M6 9.5 5 4.8l3.6 2.3h6.8L19 4.8 18 9.5a7.6 7.6 0 0 1 .4 2.4c0 3.9-3.3 6.6-6.4 6.6S5.6 15.8 5.6 11.9A7.6 7.6 0 0 1 6 9.5Z" />
      <path d="M10 12.4h.01M14 12.4h.01" strokeWidth="2.2" />
      <path d="M12 14.6l-1.2 1M12 14.6l1.2 1" strokeOpacity="0.7" />
    </Svg>
  );
}

/** Five-petal sakura blossom, used as a small ACG-flavoured accent. */
export function Sakura({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M12 12c-1.2-2.4-1.2-5.2 0-6.8 1.2 1.6 1.2 4.4 0 6.8Z"
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" fillOpacity="0.55" />
    </Svg>
  );
}

export function ClockDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <circle cx="12" cy="12.6" r="7.6" />
      <path d="M12 9v3.8l2.6 1.8" />
      <path d="M9.4 3.2h5.2" />
    </Svg>
  );
}

export function PinDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M12 21c3.4-4.6 5.4-7.4 5.4-10.2A5.4 5.4 0 0 0 6.6 10.8C6.6 13.6 8.6 16.4 12 21Z" />
      <circle cx="12" cy="10.6" r="1.9" />
    </Svg>
  );
}

export function BookmarkDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M6.5 4.5h11v15l-5.5-4-5.5 4Z" />
    </Svg>
  );
}

export function PenNib({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 20l3.6-1.2L19 7.4 16.6 5 5.2 16.4Z" />
      <path d="M13.6 8 16 10.4" />
    </Svg>
  );
}

export function MailDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2" />
      <path d="m3.6 7 8.4 6 8.4-6" />
    </Svg>
  );
}

export function GithubDoodle({ className, ...rest }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...rest}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function SearchDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m15.6 15.6 4.4 4.4" />
    </Svg>
  );
}

/** Brush stroke under a headline (like a marker swipe). */
export function BrushUnderline({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 300 18"
      preserveAspectRatio="none"
      aria-hidden
      className={className}
      {...rest}
    >
      <path
        d="M4 12c46-7 92-9 140-6 46 3 92 2 152-4-40 10-96 13-150 11C100 12 52 13 4 12Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Wavy hand-drawn divider. */
export function WaveRule({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden
      className={className}
      {...rest}
    >
      <path d="M2 7c14-8 26 6 40-1s26 6 40-1 26 6 40-1 26 6 40-1 26 6 40-1 26 6 40-1" />
    </svg>
  );
}

/** Dashed hand-drawn arrow for prev/next links. */
export function ArrowRightDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M4 12h15" />
      <path d="m14.4 7.2 4.8 4.8-4.8 4.8" />
    </Svg>
  );
}

export function ArrowLeftDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M20 12H5" />
      <path d="M9.6 7.2 4.8 12l4.8 4.8" />
    </Svg>
  );
}

/** Four-square overview icon. */
export function GridDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </Svg>
  );
}

/** Hand-drawn gear for settings. */
export function GearDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3.4v2.6M12 18v2.6M3.4 12H6M18 12h2.6M6 6l1.9 1.9M16.1 16.1 18 18M18 6l-1.9 1.9M7.9 16.1 6 18" />
    </Svg>
  );
}

/** Small note/page icon for the post list. */
export function NoteDoodle({ className, ...rest }: DoodleProps) {
  return (
    <Svg className={className} {...rest}>
      <path d="M6 3.6h8.4L19 8v12.4H6Z" />
      <path d="M14 3.6V8.2h4.6" />
      <path d="M8.6 12.4h7M8.6 16.2h5" />
    </Svg>
  );
}
