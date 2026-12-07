import { SpiceBotanicalType } from '../types';

interface SpiceBotanicalArtProps {
  type: SpiceBotanicalType;
  className?: string;
}

export function SpiceBotanicalArt({ type, className = 'w-12 h-12' }: SpiceBotanicalArtProps) {
  switch (type) {
    case 'star-anise':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 6L36 22L50 14L40 27L57 32L40 37L50 50L36 42L32 58L28 42L14 50L24 37L7 32L24 27L14 14L28 22L32 6Z"
            fill="#6A3820"
            stroke="#C49A45"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="#472212" stroke="#C49A45" strokeWidth="1" />
        </svg>
      );
    case 'cardamom':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-24 32 32)">
            <path
              d="M32 10C41 16 44 26 42 38C40 46 36 52 32 54C28 52 24 46 22 38C20 26 23 16 32 10Z"
              fill="#7A9455"
              stroke="#D8DFB8"
              strokeWidth="1.2"
            />
            <path d="M32 12V52" stroke="#4D6133" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M26 20C27 29 27 39 28 48" stroke="#5A703D" strokeWidth="1" />
            <path d="M38 20C37 29 37 39 36 48" stroke="#5A703D" strokeWidth="1" />
          </g>
        </svg>
      );
    case 'cinnamon':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(28 32 32)">
            <rect x="21" y="10" width="22" height="44" rx="8" fill="#8C4B28" stroke="#C88D5B" strokeWidth="1.2" />
            <circle cx="27" cy="18" r="4" fill="#542812" stroke="#C88D5B" strokeWidth="1" />
            <circle cx="37" cy="18" r="4" fill="#542812" stroke="#C88D5B" strokeWidth="1" />
            <path d="M32 14V52" stroke="#5C2D14" strokeWidth="1.5" />
          </g>
        </svg>
      );
    case 'clove':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(34 32 32)">
            <path d="M32 22V54" stroke="#4E2816" strokeWidth="6" strokeLinecap="round" />
            <circle cx="32" cy="17" r="7" fill="#6F3920" stroke="#C49A45" strokeWidth="1.1" />
            <path d="M25 18L32 24L39 18" stroke="#3B1D0F" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'bay-leaf':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-32 32 32)">
            <path
              d="M32 8C42 18 46 32 42 46C39 51 35 54 32 55C29 54 25 51 22 46C18 32 22 18 32 8Z"
              fill="#627848"
              stroke="#C9D4AD"
              strokeWidth="1.2"
            />
            <path d="M32 10V58" stroke="#9CAF7B" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M32 24L40 19M32 34L42 29M32 44L39 40M32 24L24 19M32 34L22 29M32 44L25 40" stroke="#9CAF7B" strokeWidth="1" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'chilli':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M44 10C48 12 49 16 46 20" stroke="#6E8144" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M44 18C50 26 44 42 28 51C20 55 12 56 10 53C15 48 24 41 29 31C33 23 36 16 44 18Z"
            fill="#9D352A"
            stroke="#DF8777"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'turmeric':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-18 32 32)">
            <rect x="14" y="24" width="36" height="16" rx="8" fill="#C78A29" stroke="#F0BD62" strokeWidth="1.2" />
            <circle cx="44" cy="32" r="7" fill="#E3971A" stroke="#FAD07A" strokeWidth="1.2" />
            <path d="M22 25V39M30 25V39" stroke="#9E6818" strokeWidth="1.1" />
          </g>
        </svg>
      );
    case 'black-pepper':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="28" r="8" fill="#2A2724" stroke="#756E63" strokeWidth="1.1" />
          <circle cx="40" cy="24" r="7" fill="#1F1D1B" stroke="#756E63" strokeWidth="1.1" />
          <circle cx="34" cy="40" r="8.5" fill="#2E2B27" stroke="#756E63" strokeWidth="1.1" />
          <circle cx="22" cy="26" r="2" fill="#524D45" />
          <circle cx="38" cy="22" r="1.8" fill="#524D45" />
        </svg>
      );
    case 'coriander':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="25" cy="27" r="7.5" fill="#B88E46" stroke="#E5CA8D" strokeWidth="1" />
          <circle cx="40" cy="26" r="7" fill="#A97F38" stroke="#E5CA8D" strokeWidth="1" />
          <circle cx="33" cy="40" r="7.5" fill="#C39A50" stroke="#E5CA8D" strokeWidth="1" />
          <path d="M25 20V34M40 19V33M33 33V47" stroke="#856025" strokeWidth="0.9" />
        </svg>
      );
    case 'cumin':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="26" cy="26" rx="3.2" ry="9" transform="rotate(-25 26 26)" fill="#8B6E41" stroke="#CBB07E" strokeWidth="0.9" />
          <ellipse cx="38" cy="27" rx="3.2" ry="9" transform="rotate(18 38 27)" fill="#7A5F35" stroke="#CBB07E" strokeWidth="0.9" />
          <ellipse cx="31" cy="40" rx="3.2" ry="9" transform="rotate(55 31 40)" fill="#967849" stroke="#CBB07E" strokeWidth="0.9" />
        </svg>
      );
    case 'fenugreek':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="21" width="10" height="8" rx="3" transform="rotate(-15 20 21)" fill="#C48B2E" stroke="#EBC170" strokeWidth="1" />
          <rect x="35" y="22" width="10" height="8" rx="3" transform="rotate(20 35 22)" fill="#B57D24" stroke="#EBC170" strokeWidth="1" />
          <rect x="27" y="36" width="10" height="8" rx="3" transform="rotate(-8 27 36)" fill="#CC9536" stroke="#EBC170" strokeWidth="1" />
        </svg>
      );
    case 'curry-leaf':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 48C26 36 36 24 48 12" stroke="#5F8B4D" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="24" cy="34" rx="5" ry="8" transform="rotate(-55 24 34)" fill="#3E6B3E" stroke="#8FBC7A" strokeWidth="0.9" />
          <ellipse cx="35" cy="36" rx="5" ry="8" transform="rotate(35 35 36)" fill="#365F36" stroke="#8FBC7A" strokeWidth="0.9" />
          <ellipse cx="34" cy="22" rx="4.5" ry="7.5" transform="rotate(-50 34 22)" fill="#477A47" stroke="#8FBC7A" strokeWidth="0.9" />
          <ellipse cx="44" cy="25" rx="4.5" ry="7.5" transform="rotate(35 44 25)" fill="#3E6B3E" stroke="#8FBC7A" strokeWidth="0.9" />
        </svg>
      );
  }
}
