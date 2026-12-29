import { assetUrl } from '../utils/assetUrl';

interface LogoProps {
  surface: 'light' | 'dark';
  className?: string;
}

export function AhsLogo({ surface, className = 'h-9 w-auto' }: LogoProps) {
  const src = assetUrl(
    surface === 'dark' ? 'assets/logos/ahs-light.png' : 'assets/logos/ahs-dark.png',
  );

  return (
    <img
      src={src}
      alt="AHS - House of Bespoke"
      className={`block object-contain select-none ${className}`}
      referrerPolicy="no-referrer"
      draggable={false}
    />
  );
}

export function RexMediaLogo({ surface, className = 'h-7 w-auto' }: LogoProps) {
  const src = assetUrl(
    surface === 'dark' ? 'assets/logos/rex-light.png' : 'assets/logos/rex-dark.png',
  );

  return (
    <img
      src={src}
      alt="Rex Media"
      className={`block object-contain select-none ${className}`}
      referrerPolicy="no-referrer"
      draggable={false}
    />
  );
}

interface LockupProps {
  surface: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLockup({ surface, size = 'md' }: LockupProps) {
  const dividerClass =
    surface === 'dark' ? 'bg-[#F5F4F1]/25' : 'bg-[#141413]/20';
  const ahsHeight =
    size === 'lg' ? 'h-14 sm:h-16' : size === 'sm' ? 'h-8' : 'h-11';
  const rexHeight =
    size === 'lg' ? 'h-7 sm:h-8' : size === 'sm' ? 'h-4' : 'h-5';

  return (
    <div className="inline-flex items-center gap-5 sm:gap-7">
      <AhsLogo surface={surface} className={ahsHeight} />
      <span className={`h-8 w-px shrink-0 ${dividerClass}`} aria-hidden="true" />
      <div className="flex flex-col justify-center">
        <span
          className={`text-[10px] tracking-[0.22em] uppercase mb-1 ${
            surface === 'dark' ? 'text-[#F5F4F1]/60' : 'text-[#5A5853]'
          }`}
        >
          Prepared By
        </span>
        <RexMediaLogo surface={surface} className={rexHeight} />
      </div>
    </div>
  );
}
