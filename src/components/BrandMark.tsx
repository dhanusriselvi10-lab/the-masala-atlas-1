interface BrandMarkProps {
  className?: string;
  variant?: 'default' | 'light' | 'gold';
}

/**
 * Custom botanical spice & compass emblem for THE MASALA ATLAS.
 * Combines a lotus-star-anise silhouette with subtle compass meridians.
 */
export function BrandMark({ className = 'w-8 h-8', variant = 'default' }: BrandMarkProps) {
  const outerRing = variant === 'light' ? '#C49A45' : '#C49A45';
  const primaryStroke = variant === 'light' ? '#F7F1E5' : variant === 'gold' ? '#C49A45' : '#193B2B';
  const accentFill = variant === 'light' ? '#C49A45' : '#C49A45';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" stroke={outerRing} strokeWidth="1.25" strokeOpacity="0.65" />
      <circle cx="20" cy="20" r="14.5" stroke={primaryStroke} strokeWidth="0.8" strokeOpacity="0.28" strokeDasharray="2 2.5" />

      {/* 8-petal star-anise & compass crest */}
      <path
        d="M20 5.5C21.3 12 24.1 15.8 30.5 18C24.1 20.2 21.3 24 20 30.5C18.7 24 15.9 20.2 9.5 18C15.9 15.8 18.7 12 20 5.5Z"
        stroke={primaryStroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 10.5C22.2 13.9 25.1 16.2 29.2 18C25.1 19.8 22.2 22.1 20 25.5C17.8 22.1 14.9 19.8 10.8 18C14.9 16.2 17.8 13.9 20 10.5Z"
        fill={accentFill}
        fillOpacity="0.22"
      />

      {/* Botanical spice petals */}
      <path
        d="M12.5 10.5C14.8 12.6 16.6 14.6 18 16.6M27.5 10.5C25.2 12.6 23.4 14.6 22 16.6M12.5 25.5C14.8 23.4 16.6 21.4 18 19.4M27.5 25.5C25.2 23.4 23.4 21.4 22 19.4"
        stroke={outerRing}
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Core cardamom seed */}
      <circle cx="20" cy="18" r="2.4" fill={accentFill} />
      <circle cx="20" cy="18" r="1" fill={primaryStroke} />

      {/* Atlas meridian arc */}
      <path
        d="M12.5 31.5C15.2 29.3 17.5 28.4 20 28.4C22.5 28.4 24.8 29.3 27.5 31.5"
        stroke={outerRing}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}
