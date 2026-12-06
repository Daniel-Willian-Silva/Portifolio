export default function Monogram({ className = '' }) {
  return (
    <svg className={`ds-mark ${className}`} viewBox="0 0 88 64" fill="none" aria-hidden="true">
      <path
        d="M8 12H22L34 24V40L22 52H8V12Z"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinejoin="miter"
      />
      <path
        d="M42 12L49 52L58 28L67 52L74 12"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
