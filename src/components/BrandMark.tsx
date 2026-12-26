import { useId } from 'react';
import type { SocialLink } from '../data/profile';

export function BrandMonogram({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="12" fill="currentColor" className="text-[#0E1A2B]" />
      <rect x="1.5" y="1.5" width="41" height="41" rx="10.5" stroke="#C6974B" strokeOpacity="0.38" strokeWidth="1" />
      <path
        d="M15 27C11.9 27 9.5 24.8 9.5 22C9.5 19.2 11.9 17 15 17C18.6 17 20.5 19.6 22 22C23.5 24.4 25.4 27 29 27C32.1 27 34.5 24.8 34.5 22C34.5 19.2 32.1 17 29 17C25.4 17 23.5 19.6 22 22C20.5 24.4 18.6 27 15 27Z"
        stroke="#D4A95D"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="22" r="1.9" fill="#F7F6F2" />
    </svg>
  );
}

export function SocialIcon({
  id,
  className = 'h-5 w-5',
}: {
  id: SocialLink['id'];
  className?: string;
}) {
  const gradId = useId();

  switch (id) {
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#229ED9" />
          <path
            d="M16.9 7.8L15.1 16.4C14.95 17.05 14.6 17.2 14.08 16.9L11.2 14.78L9.82 16.1C9.66 16.26 9.53 16.4 9.23 16.4L9.44 13.47L14.78 8.65C15.01 8.44 14.73 8.33 14.42 8.53L7.82 12.69L4.98 11.8C4.36 11.61 4.35 11.18 5.11 10.88L16.2 6.6C16.72 6.41 17.17 6.72 16.9 7.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FD5949" />
              <stop offset="0.5" stopColor="#D6249F" />
              <stop offset="1" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" fill={`url(#${gradId})`} />
          <circle cx="12" cy="12" r="4.1" stroke="#FFFFFF" strokeWidth="1.9" />
          <circle cx="17.1" cy="6.9" r="1.2" fill="#FFFFFF" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0033" />
          <path d="M10 9L15.6 12L10 15V9Z" fill="#FFFFFF" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#25D366" />
          <path
            d="M17.3 14.5C17 14.35 15.55 13.64 15.28 13.54C15.01 13.44 14.81 13.39 14.61 13.69C14.41 13.99 13.84 14.66 13.67 14.86C13.5 15.06 13.32 15.08 13.02 14.93C12.72 14.78 11.75 14.46 10.61 13.44C9.72 12.64 9.12 11.66 8.95 11.36C8.78 11.06 8.93 10.9 9.08 10.75C9.22 10.61 9.38 10.4 9.53 10.22C9.68 10.04 9.73 9.92 9.83 9.72C9.93 9.52 9.88 9.34 9.8 9.19C9.73 9.04 9.13 7.57 8.88 6.97C8.64 6.39 8.39 6.47 8.21 6.46H7.64C7.44 6.46 7.12 6.53 6.84 6.83C6.57 7.13 5.8 7.85 5.8 9.32C5.8 10.79 6.87 12.21 7.02 12.41C7.17 12.61 9.13 15.63 12.13 16.92C12.84 17.23 13.4 17.41 13.84 17.55C14.56 17.78 15.21 17.75 15.73 17.67C16.31 17.58 17.5 16.95 17.75 16.25C18 15.55 18 14.95 17.92 14.83C17.85 14.7 17.6 14.65 17.3 14.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M15.1 12.6L15.6 9.7H12.9V7.9C12.9 7.1 13.3 6.3 14.6 6.3H15.8V3.8C15.8 3.8 14.7 3.6 13.6 3.6C11.3 3.6 9.8 5 9.8 7.5V9.7H7.3V12.6H9.8V19.6C10.3 19.7 10.8 19.75 11.4 19.75C11.9 19.75 12.4 19.7 12.9 19.6V12.6H15.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M21.8 12.23C21.8 11.52 21.74 10.83 21.62 10.18H12V14.06H17.5C17.26 15.32 16.54 16.39 15.46 17.11V19.62H18.76C20.69 17.85 21.8 15.27 21.8 12.23Z"
            fill="#4285F4"
          />
          <path
            d="M12 22C14.76 22 17.07 21.09 18.76 19.62L15.46 17.11C14.54 17.72 13.37 18.08 12 18.08C9.34 18.08 7.09 16.29 6.28 13.88H2.88V16.47C4.56 19.81 8.01 22 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.28 13.88C6.07 13.27 5.96 12.62 5.96 11.95C5.96 11.28 6.08 10.63 6.28 10.02V7.43H2.88C2.19 8.8 1.8 10.33 1.8 11.95C1.8 13.57 2.19 15.1 2.88 16.47L6.28 13.88Z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.82C13.5 5.82 14.84 6.34 15.9 7.34L18.83 4.41C17.06 2.77 14.76 1.9 12 1.9C8.01 1.9 4.56 4.09 2.88 7.43L6.28 10.02C7.09 7.61 9.34 5.82 12 5.82Z"
            fill="#EA4335"
          />
        </svg>
      );
  }
}
