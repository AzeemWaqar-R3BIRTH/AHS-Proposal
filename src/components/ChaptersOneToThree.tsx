import { ArrowUpRight, Download } from 'lucide-react';
import {
  BRAND_AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMPETITIVE_ADVANTAGES,
  COMPETITORS,
} from '../data/proposalData';
import { BrandLockup } from './SeamlessLogos';
import { assetUrl } from '../utils/assetUrl';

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
      {/* CHAPTER 01: THE BUSINESS OPPORTUNITY */}
      <section
        id="chapter-01"
        className="bg-[#F5F4F1] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-[#141413]/10">
            <BrandLockup surface="light" size="md" />
            <div className="text-xs text-[#5A5853] font-mono-tabular">
              <span>Chapter 01</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>The Business Opportunity</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>DHA Karachi</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#9A7B4F] font-medium mb-4">
                  Digital Growth & Positioning Proposal · {CLIENT_PROFILE.instagramHandle}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-medium tracking-tight text-[#141413] headline-balance">
                  {CHAPTER_ONE_DATA.headline}
                </h1>
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5A5853] max-w-[62ch]">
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
                    <span>Download PDF Dossier</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#141413]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {CLIENT_PROFILE.locations.map((loc) => (
                  <div key={loc.label}>
                    <p className="text-xs text-[#9A7B4F] font-medium">
                      {loc.label} · {loc.verification}
                    </p>
                    <p className="mt-1 text-sm text-[#141413] leading-snug">
                      {loc.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] lg:min-h-[480px] overflow-hidden bg-[#1E1D1B]">
                <img
                  src={assetUrl('src/assets/images/ahs_atelier_hero_1798547041228.jpg')}
                  alt="Bespoke tailored charcoal suit jacket on dress form inside atelier"
                  className="w-full h-full lg:h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-[#F5F4F1]">
                  <p className="text-xs text-[#C5A572] font-medium">
                    Verified House Scope · Karachi
                  </p>
                  <p className="mt-1 text-sm text-[#F5F4F1]/90">
                    {CLIENT_PROFILE.primaryOfferings.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Profile Strip */}
          <div className="mt-14 pt-8 border-t border-[#141413]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-xs text-[#5A5853]">Instagram Identity</p>
              <a
                href={CLIENT_PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-[#141413] hover:text-[#9A7B4F] transition-colors"
              >
                <span>{CLIENT_PROFILE.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <p className="text-xs text-[#5A5853]">Web Portal</p>
              <a
                href={CLIENT_PROFILE.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-[#141413] hover:text-[#9A7B4F] transition-colors"
              >
                <span>ahspremiumwear.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <p className="text-xs text-[#5A5853]">Concierge WhatsApp</p>
              <a
                href={CLIENT_PROFILE.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-base font-medium font-mono-tabular text-[#141413] hover:text-[#9A7B4F] transition-colors"
              >
                <span>{CLIENT_PROFILE.whatsappDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <p className="text-xs text-[#5A5853]">Target Proposal Subdomain</p>
              <p className="mt-1 text-base font-medium font-mono-tabular text-[#141413]">
                {CLIENT_PROFILE.proposalSubdomain}
              </p>
            </div>
          </div>

          {/* 4 Consequences vs 4 Immediate Gains */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-[#141413]/10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#5A5853] mb-2">
                Commercial Risk of Standing Still
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-6">
                Four Consequences of Leaving Opportunities Unaddressed
              </h2>
              <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
                {CHAPTER_ONE_DATA.consequencesOfInaction.map((item) => (
                  <div key={item.index} className="py-5 flex gap-5">
                    <span className="font-mono-tabular text-xs text-[#9A7B4F] pt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#141413]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A5853]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] mb-2">
                Partnership Upside
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#141413] mb-6">
                Four Immediate Business Gains to Pursue
              </h2>
              <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10 bg-[#E9E7E2]/60 px-6">
                {CHAPTER_ONE_DATA.immediateGains.map((item) => (
                  <div key={item.index} className="py-5 flex gap-5">
                    <span className="font-mono-tabular text-xs text-[#141413] pt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#141413]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5A5853]">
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

      {/* CHAPTER 02: BRAND AUDIT AND GROWTH OPPORTUNITIES */}
      <section
        id="chapter-02"
        className="bg-[#141413] text-[#F5F4F1] border-b border-[#F5F4F1]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-[#F5F4F1]/12">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
                Chapter 02 · Brand Audit & Growth Opportunities
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
                Protecting the Sartorial Equity Already Built While Closing Digital Discovery Gaps
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#F5F4F1]/75">
                Every observation below distinguishes verified public facts from items flagged for live analytics verification during onboarding—no assumptions presented as certainty.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] overflow-hidden bg-[#1E1D1B]">
                <img
                  src={assetUrl('src/assets/images/ahs_fabric_craft_1798547040252.jpg')}
                  alt="Master tailor hand-basting bespoke charcoal wool lapel"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#C5A572] font-semibold pb-3 border-b border-[#F5F4F1]/15">
                  Assets Already Built
                </h3>
                <div className="mt-4 space-y-6">
                  {BRAND_AUDIT_DATA.assetsBuilt.map((asset) => (
                    <div key={asset.title} className="pb-5 border-b border-[#F5F4F1]/10">
                      <p className="text-xs text-[#C5A572] mb-1">
                        {asset.status}
                      </p>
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
                  Strategic Opportunities
                </h3>
                <div className="mt-4 space-y-6">
                  {BRAND_AUDIT_DATA.strategicOpportunities.map((opp) => (
                    <div key={opp.title} className="pb-5 border-b border-[#F5F4F1]/10">
                      <p className="text-xs text-[#F5F4F1]/55 mb-1">
                        {opp.status}
                      </p>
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
        </div>
      </section>

      {/* CHAPTER 03: COMPETITIVE LANDSCAPE */}
      <section
        id="chapter-03"
        className="bg-[#E9E7E2] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#9A7B4F] mb-3">
              Chapter 03 · Competitive Intelligence · DHA & Clifton, Karachi
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#141413] headline-balance">
              Five Direct Karachi Menswear Houses & How AHS Wins Its Own Lane
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A5853]">
              Rather than chasing mass designer volume or unverified vanity metrics, AHS can carve out the quiet-luxury, craft-transparent bespoke position across DHA Phase 5 and Phase 8.
            </p>
          </div>

          {/* Competitive Matrix Table */}
          <div className="mt-10 overflow-x-auto bg-[#F5F4F1] border border-[#141413]/10">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#141413]/15 text-xs uppercase tracking-[0.12em] text-[#5A5853]">
                  <th className="py-4 px-5 font-medium">House</th>
                  <th className="py-4 px-5 font-medium">DHA / Clifton Footprint</th>
                  <th className="py-4 px-5 font-medium">Heritage & Tone</th>
                  <th className="py-4 px-5 font-medium">Video Cadence</th>
                  <th className="py-4 px-5 font-medium">Local Search</th>
                  <th className="py-4 px-5 font-medium">Booking Flow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141413]/10 text-sm">
                <tr className="bg-[#141413] text-[#F5F4F1]">
                  <td className="py-4 px-5 font-semibold">
                    AHS - House of Bespoke (Target)
                  </td>
                  <td className="py-4 px-5 text-[#F5F4F1]/80">
                    Phase 8 (Zulfiqar Ave) & Phase 5 (Zamzama)
                  </td>
                  <td className="py-4 px-5 text-[#C5A572]">
                    Quiet Architectural Bespoke
                  </td>
                  <td className="py-4 px-5">4–6 Craft Reels / Mo</td>
                  <td className="py-4 px-5">Dual-Branch Maps + GEO</td>
                  <td className="py-4 px-5">Guided WhatsApp Concierge</td>
                </tr>
                {COMPETITORS.map((comp) => (
                  <tr key={comp.name} className="hover:bg-[#E9E7E2]/45 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#141413]">
                      {comp.name}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.karachiPresence}
                    </td>
                    <td className="py-4 px-5 text-[#141413]">
                      {comp.matrix.atelierHeritage}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.matrix.editorialVideo}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.matrix.localSearchVisibility}
                    </td>
                    <td className="py-4 px-5 text-[#5A5853]">
                      {comp.matrix.privateConsultationFlow}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Competitor Intelligence */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPETITORS.map((comp) => (
              <article
                key={comp.name}
                className="bg-[#F5F4F1] border border-[#141413]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#9A7B4F] font-medium">
                    {comp.karachiPresence}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#141413]">
                    {comp.name}
                  </h3>

                  <div className="mt-5 space-y-3.5 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-[#141413]">
                        Positioning
                      </p>
                      <p className="mt-0.5 text-[#5A5853] leading-relaxed">
                        {comp.positioning}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#141413]">
                        Competitive Advantage
                      </p>
                      <p className="mt-0.5 text-[#5A5853] leading-relaxed">
                        {comp.competitiveAdvantage}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#141413]">
                        Market Opportunity
                      </p>
                      <p className="mt-0.5 text-[#5A5853] leading-relaxed">
                        {comp.marketOpportunity}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#141413]/10">
                  <p className="text-xs font-semibold text-[#9A7B4F]">
                    Rex Media Counter Strategy
                  </p>
                  <p className="mt-1 text-sm text-[#141413] leading-relaxed">
                    {comp.rexCounterStrategy}
                  </p>
                </div>
              </article>
            ))}

            {/* 3 Defensible Competitive Advantages */}
            <aside className="bg-[#141413] text-[#F5F4F1] p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C5A572]">
                  Strategic Synthesis
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#F5F4F1]">
                  Three Defensible Advantages AHS Can Own
                </h3>
                <div className="mt-6 space-y-5">
                  {COMPETITIVE_ADVANTAGES.map((adv) => (
                    <div key={adv.index} className="pb-4 border-b border-[#F5F4F1]/12 last:border-b-0 last:pb-0">
                      <p className="font-mono-tabular text-xs text-[#C5A572]">
                        {adv.index} · {adv.title}
                      </p>
                      <p className="mt-1 text-sm text-[#F5F4F1]/80 leading-relaxed">
                        {adv.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
