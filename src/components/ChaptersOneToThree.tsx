import { ArrowUpRight, Download } from 'lucide-react';
import {
  BRAND_AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMPETITIVE_ADVANTAGES,
  COMPETITORS,
  PACKAGE_DETAILS,
} from '../data/proposalData';
import { BrandLockup } from './SeamlessLogos';
import { AtelierScratchReveal } from './AtelierScratchReveal';

interface ChaptersOneToThreeProps {
  onDownloadPdf: () => void;
  onOpenBooking: () => void;
}

export function ChaptersOneToThree({
  onDownloadPdf,
  onOpenBooking,
}: ChaptersOneToThreeProps) {
  return (
    <>
      {/* SECTION 01: THE OPPORTUNITY */}
      <section
        id="chapter-01"
        className="scroll-mt-16 bg-[#F5F4F1] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-[#141413]/10">
            <BrandLockup surface="light" size="md" />
            <div className="text-xs text-[#5A5853] font-mono-tabular">
              <span>01</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>The Opportunity</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>DHA Phase 8, Karachi</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B4F] font-medium mb-4">
                  Digital Growth Proposal · {CLIENT_PROFILE.instagramHandle}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium tracking-tight text-[#141413] headline-balance">
                  {CHAPTER_ONE_DATA.headline}
                </h1>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5A5853] max-w-[60ch]">
                  {CHAPTER_ONE_DATA.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="px-6 py-3 text-sm font-medium bg-[#141413] text-[#F5F4F1] hover:bg-[#9A7B4F] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Schedule Strategy Session
                  </button>
                  <button
                    type="button"
                    onClick={onDownloadPdf}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#141413]/25 text-[#141413] hover:border-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF Proposal</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#141413]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-[#5A5853]">Instagram</p>
                  <a
                    href={CLIENT_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#9A7B4F] transition-colors"
                  >
                    <span>{CLIENT_PROFILE.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#5A5853]">WhatsApp Concierge</p>
                  <a
                    href={CLIENT_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold font-mono-tabular text-[#141413] hover:text-[#9A7B4F] transition-colors"
                  >
                    <span>{CLIENT_PROFILE.whatsappDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#5A5853]">Atelier Location</p>
                  <p className="mt-1 text-sm font-medium text-[#141413] leading-snug">
                    {CLIENT_PROFILE.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Executive Retainer Card (replaces removed schematic) */}
            <div className="lg:col-span-5">
              <div className="h-full bg-[#141413] text-[#F5F4F1] border border-[#141413]/15 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#C5A572]">
                    Proposed Monthly Scope
                  </p>
                  <p className="mt-4 font-display text-5xl font-medium text-[#F5F4F1] leading-none">
                    {PACKAGE_DETAILS.priceDisplay}
                  </p>
                  <p className="mt-2 text-xs text-[#F5F4F1]/65 uppercase tracking-[0.16em]">
                    {PACKAGE_DETAILS.billingCycle} · {PACKAGE_DETAILS.horizon}
                  </p>
                </div>

                <div className="my-8 grid grid-cols-2 gap-6 py-6 border-t border-b border-[#F5F4F1]/12">
                  <div>
                    <p className="font-mono-tabular text-4xl font-medium text-[#C5A572]">
                      12
                    </p>
                    <p className="mt-1.5 text-xs text-[#F5F4F1]/80 uppercase tracking-[0.12em]">
                      Reels / Month
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-4xl font-medium text-[#C5A572]">
                      08
                    </p>
                    <p className="mt-1.5 text-xs text-[#F5F4F1]/80 uppercase tracking-[0.12em]">
                      Static & Carousel
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-[#C5A572] font-medium uppercase tracking-[0.16em]">
                    House Focus · Karachi
                  </p>
                  <p className="mt-2 text-sm text-[#F5F4F1]/80 leading-relaxed">
                    {CLIENT_PROFILE.primaryOfferings.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Risks vs 3 Gains */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 pt-12 border-t border-[#141413]/10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#5A5853] mb-2">
                Cost of Standing Still
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-5">
                Three Key Commercial Risks
              </h2>
              <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
                {CHAPTER_ONE_DATA.risks.map((item) => (
                  <div key={item.index} className="py-4 flex gap-4">
                    <span className="font-mono-tabular text-xs text-[#9A7B4F] pt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#141413]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A5853]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] mb-2">
                Partnership Outcome
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-5">
                Three Immediate Gains
              </h2>
              <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10 bg-[#E9E7E2]/65 px-6">
                {CHAPTER_ONE_DATA.gains.map((item) => (
                  <div key={item.index} className="py-4 flex gap-4">
                    <span className="font-mono-tabular text-xs text-[#141413] pt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#141413]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A5853]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: BRAND AUDIT */}
      <section
        id="chapter-02"
        className="scroll-mt-16 bg-[#141413] text-[#F5F4F1] border-b border-[#F5F4F1]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-3xl pb-10 border-b border-[#F5F4F1]/12">
            <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
              02 · Brand Audit
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
              Strong Atelier Foundations. Clear Digital Gaps to Close.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#C5A572] font-semibold pb-3 border-b border-[#F5F4F1]/15">
                Already Built
              </h3>
              <div className="mt-4 divide-y divide-[#F5F4F1]/10">
                {BRAND_AUDIT_DATA.assetsBuilt.map((asset) => (
                  <div key={asset.title} className="py-5">
                    <p className="text-xs text-[#C5A572] mb-1">{asset.status}</p>
                    <h4 className="text-base font-semibold text-[#F5F4F1]">
                      {asset.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F4F1]/75">
                      {asset.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F5F4F1]/70 font-semibold pb-3 border-b border-[#F5F4F1]/15">
                Opportunities Ahead
              </h3>
              <div className="mt-4 divide-y divide-[#F5F4F1]/10">
                {BRAND_AUDIT_DATA.gapsToClose.map((opp) => (
                  <div key={opp.title} className="py-5">
                    <p className="text-xs text-[#F5F4F1]/55 mb-1">{opp.status}</p>
                    <h4 className="text-base font-semibold text-[#F5F4F1]">
                      {opp.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F4F1]/75">
                      {opp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: COMPETITIVE LANDSCAPE & SCRATCH THESIS */}
      <section
        id="chapter-03"
        className="scroll-mt-16 bg-[#E9E7E2] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#9A7B4F] mb-3">
              03 · Competitive Landscape · DHA & Clifton, Karachi
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#141413] headline-balance">
              Four Direct Neighbours & Where AHS Wins
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto bg-[#F5F4F1] border border-[#141413]/10">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-[#141413]/15 text-xs uppercase tracking-[0.12em] text-[#5A5853]">
                  <th className="py-4 px-5 font-medium">House</th>
                  <th className="py-4 px-5 font-medium">Area</th>
                  <th className="py-4 px-5 font-medium">Video Cadence</th>
                  <th className="py-4 px-5 font-medium">Booking Flow</th>
                  <th className="py-4 px-5 font-medium">Opening for AHS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141413]/10 text-sm">
                <tr className="bg-[#141413] text-[#F5F4F1]">
                  <td className="py-4 px-5 font-semibold">
                    AHS House of Bespoke
                  </td>
                  <td className="py-4 px-5 text-[#F5F4F1]/80">DHA Phase 8</td>
                  <td className="py-4 px-5 text-[#C5A572]">
                    12 Reels & 8 Posts / Mo
                  </td>
                  <td className="py-4 px-5">Guided WhatsApp</td>
                  <td className="py-4 px-5 text-[#F5F4F1]/85">
                    Quiet architectural tailoring & fast concierge
                  </td>
                </tr>
                {COMPETITORS.map((comp) => (
                  <tr
                    key={comp.name}
                    className="hover:bg-[#E9E7E2]/45 transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-[#141413]">
                      {comp.name}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">{comp.area}</td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.videoCadence}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.bookingFlow}
                    </td>
                    <td className="py-4 px-5 text-[#141413]">
                      {comp.ahsOpening}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 3 Compact Winning Lanes */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPETITIVE_ADVANTAGES.map((adv) => (
              <div
                key={adv.index}
                className="bg-[#F5F4F1] border border-[#141413]/10 p-6"
              >
                <p className="font-mono-tabular text-xs text-[#9A7B4F]">
                  {adv.index}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#141413]">
                  {adv.title}
                </h3>
                <p className="mt-2 text-sm text-[#5A5853] leading-relaxed">
                  {adv.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Moved Scratch Off Reveal Card (Strategic Thesis) */}
          <div className="mt-10">
            <AtelierScratchReveal />
          </div>
        </div>
      </section>
    </>
  );
}
