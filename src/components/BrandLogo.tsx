import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-full bg-white border border-[var(--brand-border)] overflow-hidden shrink-0 shadow-xs ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight text-base sm:text-lg ${
              isLightText ? 'text-white' : 'text-[var(--brand-text)]'
            }`}
          >
            {BRAND.persianName}
          </span>
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-[#d8cfc7]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        </span>
      )}
    </span>
  );
}
