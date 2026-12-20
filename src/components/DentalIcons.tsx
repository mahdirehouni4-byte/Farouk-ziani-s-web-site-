interface IconProps {
  className?: string;
}

export function ToothLogoIcon({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 10C19.5 6.5 11.5 7 9.5 14.5C7.8 20.8 10 28 12.2 33.2C14.1 37.8 15.2 42 18 42C20.6 42 21.6 35.5 23.2 31.8C23.5 31 24.5 31 24.8 31.8C26.4 35.5 27.4 42 30 42C32.8 42 33.9 37.8 35.8 33.2C38 28 40.2 20.8 38.5 14.5C36.5 7 28.5 6.5 24 10Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 6L37.4 9.6L41 11L37.4 12.4L36 16L34.6 12.4L31 11L34.6 9.6L36 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ToothOutlineIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 7.5C13 5.2 7.8 5.5 6.4 10.4C5.2 14.5 6.6 19.2 8.1 22.6C9.4 25.5 10.2 28 12 28C13.7 28 14.4 23.8 15.4 21.4C15.6 20.8 16.4 20.8 16.6 21.4C17.6 23.8 18.3 28 20 28C21.8 28 22.6 25.5 23.9 22.6C25.4 19.2 26.8 14.5 25.6 10.4C24.2 5.5 19 5.2 16 7.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToothConsultIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 11C16 8.2 9.5 8.6 8 15C6.8 20.2 8.6 26.2 10.4 30.6C12 34.4 12.9 38 15.2 38C17.4 38 18.2 32.8 19.5 29.8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 11C23.6 8.2 29.8 8.6 31.4 15C32.1 17.8 32 21 31.2 24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="29" r="6.5" stroke="currentColor" strokeWidth="2.4" />
      <path
        d="M35 34L40 39"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ToothShieldIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 11C16.8 8.2 10 8.8 8.5 15.2C7.2 20.6 9 26.8 11 31.4C12.7 35.4 13.7 39 16 39C18.2 39 19 33.8 20.4 30.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 11C24.8 8.2 31.4 8.8 33 15.2C33.4 17 33.5 19.2 33.2 21.4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 22L39.5 25V30.8C39.5 35.6 36.2 38.6 32 40.5C27.8 38.6 24.5 35.6 24.5 30.8V25L32 22Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M29 31L31.2 33.2L35.4 28.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ToothCleaningIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 12C19.5 8.5 12 9 10.2 16C8.6 22 10.6 28.8 12.8 33.6C14.6 37.6 15.6 41 18.2 41C20.6 41 21.6 35.2 23.2 31.8C23.5 31 24.5 31 24.8 31.8C26.4 35.2 27.4 41 29.8 41C32.4 41 33.4 37.6 35.2 33.6C37.4 28.8 39.4 22 37.8 16C36 9 28.5 8.5 24 12Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 22H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <rect x="18" y="19" width="4.5" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
      <rect x="25.5" y="19" width="4.5" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ToothWhiteningIcon({ className = 'w-10 h-10' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 14C20 11 13.5 11.4 12 17.5C10.8 22.5 12.6 28.2 14.5 32.5C16.1 36.2 17 39 19.2 39C21.3 39 22.1 34 23.3 31C23.6 30.3 24.4 30.3 24.7 31C25.9 34 26.7 39 28.8 39C31 39 31.9 36.2 33.5 32.5C35.4 28.2 37.2 22.5 36 17.5C34.5 11.4 28 11 24 14Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 7L37.2 10.2L40.4 11.4L37.2 12.6L36 15.8L34.8 12.6L31.6 11.4L34.8 10.2L36 7Z"
        fill="currentColor"
      />
      <path
        d="M11 8L11.9 10.4L14.3 11.3L11.9 12.2L11 14.6L10.1 12.2L7.7 11.3L10.1 10.4L11 8Z"
        fill="currentColor"
        opacity="0.8"
      />
    </svg>
  );
}
