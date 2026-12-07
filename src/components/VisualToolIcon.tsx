import type { VisualToolId } from '../types/assessment';

interface VisualToolIconProps {
  visualId: VisualToolId;
  size?: 'md' | 'sm';
}

export function VisualToolIcon({ visualId, size = 'md' }: VisualToolIconProps) {
  const boxClass = size === 'sm' ? 'w-16 h-16' : 'w-28 h-28 sm:w-32 sm:h-32';

  const renderSvg = () => {
    switch (visualId) {
      case 'gcp':
        return (
          <svg
            viewBox="0 0 128 104"
            className="w-full h-full"
            role="img"
            aria-label="Visual identification diagram"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M78.5 34.5C73.2 21.8 60.5 14 46.2 15.8C32.4 17.5 21.8 28.4 20.3 42.1L35.4 45.2C36.6 37.3 43.3 31.2 51.5 31.2C58.6 31.2 64.7 35.7 67 42.1L78.5 34.5Z"
              fill="#EA4335"
            />
            <path
              d="M78.5 34.5L67 42.1C68.3 42 69.6 41.9 71 41.9C81.8 41.9 90.5 50.4 90.5 61C90.5 71.5 81.8 80 71 80H62V95H71.8C90.1 95 105 80.1 105 61.8C105 46.2 93.7 33.4 78.5 34.5Z"
              fill="#FBBC05"
            />
            <path
              d="M40 80H62V95H40C29.4 95 20.6 88.8 16.5 79.8L30.2 72.9C32.3 77.2 35.9 80 40 80Z"
              fill="#34A853"
            />
            <path
              d="M20.3 42.1C11.3 46.2 5 55.3 5 66C5 71.1 6.5 75.9 9.1 79.9C11.2 83.2 13.7 85.9 16.5 88L30.2 72.9C24.5 70.7 20.5 65.2 20.5 58.8C20.5 50.6 27.1 44.1 35.4 45.2L20.3 42.1Z"
              fill="#4285F4"
            />
            <path
              d="M40 80H71C81.8 80 90.5 71.5 90.5 61C90.5 50.4 81.8 41.9 71 41.9C69.5 41.9 68.1 42.1 66.7 42.4C64.2 35.8 57.9 31.2 50.5 31.2C41.4 31.2 33.9 38.4 33.4 47.4C26 48.2 20.2 54.4 20.2 62C20.2 71.9 28.9 80 40 80Z"
              fill="#0F1426"
            />
          </svg>
        );

      case 'git':
        return (
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            role="img"
            aria-label="Visual identification diagram"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="21"
              y="21"
              width="78"
              height="78"
              rx="14"
              transform="rotate(45 60 60)"
              fill="#F05032"
            />
            <path
              d="M44 26L56 38V82M56 50L75 69"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="56" cy="40" r="8.5" fill="#F05032" stroke="#FFFFFF" strokeWidth="5.5" />
            <circle cx="56" cy="80" r="8.5" fill="#F05032" stroke="#FFFFFF" strokeWidth="5.5" />
            <circle cx="77" cy="70" r="8.5" fill="#F05032" stroke="#FFFFFF" strokeWidth="5.5" />
          </svg>
        );

      case 'lambda':
        return (
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            role="img"
            aria-label="Visual identification diagram"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="12"
              y="12"
              width="96"
              height="96"
              rx="20"
              fill="#FF9900"
              fillOpacity="0.16"
              stroke="#FF9900"
              strokeWidth="3.5"
            />
            <circle cx="28" cy="27" r="3" fill="#FF9900" fillOpacity="0.65" />
            <circle cx="38" cy="27" r="3" fill="#FF9900" fillOpacity="0.45" />
            <circle cx="48" cy="27" r="3" fill="#FF9900" fillOpacity="0.3" />
            <path
              d="M40 38H52.5L78.5 89H89V95H71.5L58.2 68.5L44.5 95H32.5L52.8 57.6L46.5 45H40V38Z"
              fill="#FF9900"
            />
          </svg>
        );

      case 'docker':
        return (
          <svg
            viewBox="0 0 140 108"
            className="w-full h-full"
            role="img"
            aria-label="Visual identification diagram"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="#2496ED">
              <rect x="61" y="16" width="13" height="11" rx="1.5" />
              <rect x="29" y="30" width="13" height="11" rx="1.5" />
              <rect x="45" y="30" width="13" height="11" rx="1.5" />
              <rect x="61" y="30" width="13" height="11" rx="1.5" />
              <rect x="13" y="44" width="13" height="11" rx="1.5" />
              <rect x="29" y="44" width="13" height="11" rx="1.5" />
              <rect x="45" y="44" width="13" height="11" rx="1.5" />
              <rect x="61" y="44" width="13" height="11" rx="1.5" />
              <rect x="77" y="44" width="13" height="11" rx="1.5" />
            </g>
            <path
              d="M126 52.5C122.4 49.9 116.5 48.8 111.5 49.6C110.5 43.2 106.4 38.4 102 35.8L99.5 34.4L97.9 36.8C95.3 40.9 94.6 46.8 96.4 52.3C94.3 53.7 90.8 55.1 86.4 55.1H9.5C8.5 64.5 11.1 74.5 17.5 81.9C24.7 90.2 36.1 94.5 51.2 94.5C77.5 94.5 97.6 82.8 107.8 62.6C112.9 62.9 121.4 62.5 126.9 56.4L128 55.1L126 52.5Z"
              fill="#2496ED"
            />
            <circle cx="32" cy="72" r="3.4" fill="#0F1426" />
          </svg>
        );

      case 'kubernetes':
        return (
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            role="img"
            aria-label="Visual identification diagram"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M60 8L100.7 27.6L110.8 71.6L82.6 106.9H37.4L9.2 71.6L19.3 27.6L60 8Z"
              fill="#326CE5"
              stroke="#326CE5"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="61" r="24" fill="none" stroke="#FFFFFF" strokeWidth="5" />
            <circle cx="60" cy="61" r="8" fill="#FFFFFF" />
            <g stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round">
              <line x1="60" y1="61" x2="60" y2="25" />
              <line x1="60" y1="61" x2="88.1" y2="38.6" />
              <line x1="60" y1="61" x2="95.1" y2="69" />
              <line x1="60" y1="61" x2="75.6" y2="93.4" />
              <line x1="60" y1="61" x2="44.4" y2="93.4" />
              <line x1="60" y1="61" x2="24.9" y2="69" />
              <line x1="60" y1="61" x2="31.9" y2="38.6" />
            </g>
            <circle cx="60" cy="61" r="3" fill="#326CE5" />
          </svg>
        );
    }
  };

  return (
    <div className="my-3 rounded-lg bg-surface/90 border border-outline-variant p-5 flex items-center justify-center">
      <div className={`${boxClass} flex items-center justify-center`}>{renderSvg()}</div>
    </div>
  );
}
