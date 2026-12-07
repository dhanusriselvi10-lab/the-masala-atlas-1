interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = light ? 'text-[#F7F1E5]' : 'text-[#193B2B]';
  const kickerColor = light ? 'text-[#C49A45]' : 'text-[#9D352A]';
  const subtitleColor = light ? 'text-[#F7F1E5]/85' : 'text-[#25251F]/80';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {kicker && (
        <p className={`text-xs font-semibold tracking-[0.14em] uppercase mb-3 ${kickerColor}`}>
          {kicker}
        </p>
      )}
      <h2
        className={`font-serif-display text-3xl sm:text-4xl font-semibold leading-tight tracking-tight [text-wrap:balance] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
