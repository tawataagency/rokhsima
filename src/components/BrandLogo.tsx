import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 bg-[#fadff0] ring-1 ring-black/10 ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`لوگوی ${BRAND.persianName}`}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-extrabold ${
            compact ? 'w-9 h-9 text-sm' : 'w-11 h-11 text-base'
          } bg-[var(--brand-primary)] text-white`}
          aria-hidden="true"
        >
          ر
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[11px] font-semibold tracking-wider mt-1 ${
              isLightText ? 'text-[#fde2f0]' : 'text-[#3d6318]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
