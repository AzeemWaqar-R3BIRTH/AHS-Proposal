import {
  ArrowUpRight,
  Check,
  Download,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  AGENCY_CONFIG,
  CLIENT_PROFILE,
  PACKAGE_DETAILS,
  ROADMAP_PHASES,
} from '../data/proposalData';
import { BrandLockup } from './SeamlessLogos';

interface ChaptersFiveToEightProps {
  onDownloadPdf: () => void;
  pdfDownloaded: boolean;
  onOpenBooking: () => void;
  onReplayIntro: () => void;
}

export function ChaptersFiveToEight({
  onDownloadPdf,
  pdfDownloaded,
  onOpenBooking,
  onReplayIntro,
}: ChaptersFiveToEightProps) {
  return (
    <>
      {/* SECTION 05: THE MONTHLY PACKAGE & 90 DAY PLAN */}
      <section
        id="chapter-05"
        className="scroll-mt-16 bg-[#E9E7E2] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#9A7B4F] mb-3">
              05 · Monthly Package & 90 Day Plan
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#141413] headline-balance">
              One Clear Retainer. Everything Included.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A5853]">
              No fragmented line items or separate service fees. One monthly retainer covers creative production, social management, paid campaign execution, local search optimisation, and reporting.
            </p>
          </div>

          {/* Flat Single Package Card: PKR 350,000 / Month */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#141413]/15 overflow-hidden">
            <div className="lg:col-span-5 bg-[#141413] text-[#F5F4F1] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#C5A572]">
                  {PACKAGE_DETAILS.name}
                </p>
                <p className="mt-4 font-display text-5xl sm:text-6xl font-medium text-[#F5F4F1] leading-none">
                  {PACKAGE_DETAILS.priceDisplay}
                </p>
                <p className="mt-2.5 text-xs uppercase tracking-[0.18em] text-[#F5F4F1]/65">
                  {PACKAGE_DETAILS.billingCycle} · {PACKAGE_DETAILS.horizon}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 py-6 border-t border-b border-[#F5F4F1]/12">
                  {PACKAGE_DETAILS.headlineDeliverables.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono-tabular text-2xl sm:text-3xl font-medium text-[#C5A572]">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[11px] text-[#F5F4F1]/75 leading-tight">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs text-[#F5F4F1]/65 leading-relaxed">
                  {PACKAGE_DETAILS.adSpendNote}
                </p>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="mt-5 w-full px-5 py-3.5 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors cursor-pointer"
                >
                  Confirm Package & Start Month 01
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F5F4F1] p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] font-semibold pb-4 border-b border-[#141413]/12">
                Included in the Monthly Package
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-4 text-sm sm:text-[15px] text-[#141413]">
                {PACKAGE_DETAILS.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#9A7B4F] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compact 90 Day Rollout */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="bg-[#F5F4F1] border border-[#141413]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono-tabular text-xs text-[#9A7B4F] font-medium">
                    {phase.phase}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#141413]">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5A5853] leading-relaxed">
                    {phase.summary}
                  </p>
                </div>
                <ul className="mt-5 pt-4 border-t border-[#141413]/10 space-y-1.5 text-xs text-[#141413]">
                  {phase.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#9A7B4F]">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: NEXT STEPS & CONTACT */}
      <section
        id="chapter-06"
        className="scroll-mt-16 bg-[#141413] text-[#F5F4F1]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
                06 · Next Steps
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
                Ready to Launch Your First 30 Days?
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#F5F4F1]/75 leading-relaxed max-w-xl">
                Let us schedule a brief call to confirm your Phase 8 shoot dates, align on brand tone, and activate Month 01 production.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-3.5 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Consultation
                </button>

                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#F5F4F1]/25 text-[#F5F4F1] hover:border-[#C5A572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C5A572]" />
                  <span>
                    {pdfDownloaded ? 'PDF Downloaded' : 'Download PDF Proposal'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1E1D1B] border border-[#F5F4F1]/12 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C5A572] font-semibold">
                Rex Media Contact
              </p>
              <div className="mt-5 space-y-3.5 text-sm">
                <a
                  href={AGENCY_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-2.5 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#C5A572]" />
                    <span>WhatsApp</span>
                  </span>
                  <span className="font-mono-tabular text-xs text-[#F5F4F1]/75">
                    {AGENCY_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={AGENCY_CONFIG.phoneHref}
                  className="flex items-center justify-between py-2.5 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C5A572]" />
                    <span>Telephone</span>
                  </span>
                  <span className="font-mono-tabular text-xs text-[#F5F4F1]/75">
                    {AGENCY_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${AGENCY_CONFIG.email}?subject=AHS%20House%20of%20Bespoke%20Growth%20Proposal`}
                  className="flex items-center justify-between py-2.5 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#C5A572]" />
                    <span>Email</span>
                  </span>
                  <span className="text-xs text-[#F5F4F1]/75">
                    {AGENCY_CONFIG.email}
                  </span>
                </a>

                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-2.5 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <ArrowUpRight className="w-4 h-4 text-[#C5A572]" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-xs text-[#F5F4F1]/75">
                    {AGENCY_CONFIG.instagramHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <footer className="mt-14 pt-8 border-t border-[#F5F4F1]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <BrandLockup surface="dark" size="sm" />

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#F5F4F1]/60">
              <a
                href={AGENCY_CONFIG.website}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F5F4F1] transition-colors"
              >
                rexmedia.ae
              </a>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 text-[#F5F4F1]/75 hover:text-[#C5A572] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro</span>
              </button>
              <span>Prepared exclusively for {CLIENT_PROFILE.name}</span>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
