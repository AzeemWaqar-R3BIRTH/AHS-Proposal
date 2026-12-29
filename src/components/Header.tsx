import { assetUrl } from '../utils/assetUrl';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#chapter-01', label: 'Opportunity' },
  { href: '#chapter-02', label: 'Audit' },
  { href: '#chapter-03', label: 'Competitors' },
  { href: '#chapter-04', label: 'Architecture' },
  { href: '#chapter-07', label: 'Roadmap' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F5F4F1]/95 border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#chapter-01"
          aria-label="AHS - House of Bespoke Proposal Home"
          className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A7B4F]"
        >
          <img
            src={assetUrl('assets/logos/ahs-dark.png')}
            alt="AHS - House of Bespoke"
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        <nav
          aria-label="Proposal Chapters"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A5853]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 hover:text-[#141413] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A7B4F]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 text-xs sm:text-sm font-medium bg-[#141413] text-[#F5F4F1] hover:bg-[#9A7B4F] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7B4F]"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
