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
  COMMERCIAL_ADDONS,
  CONTENT_PILLARS,
  ROADMAP_PHASES,
} from '../data/proposalData';
import { summarizeScopeSelection } from '../utils/proposalLogic';
import { BrandLockup } from './SeamlessLogos';
import { assetUrl } from '../utils/assetUrl';

interface ChaptersFiveToEightProps {
  selectedAddOns: string[];
  onToggleAddOn: (id: string) => void;
  onDownloadPdf: () => void;
  pdfDownloaded: boolean;
  onOpenBooking: () => void;
  onReplayIntro: () => void;
}

export function ChaptersFiveToEight({
  selectedAddOns,
  onToggleAddOn,
  onDownloadPdf,
  pdfDownloaded,
  onOpenBooking,
  onReplayIntro,
}: ChaptersFiveToEightProps) {
  const scopeSummary = summarizeScopeSelection(selectedAddOns);

  return (
    <>
      {/* CHAPTER 05: DIGITAL DISCOVERY AND CONVERSION */}
      <section
        id="chapter-05"
        className="bg-[#F5F4F1] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-mono-tabular text-xs text-[#9A7B4F] mb-3">
                  Chapter 05 · Digital Discovery & Conversion Infrastructure
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#141413] headline-balance">
                  From Local Karachi Search to a Confirmed Private Fitting on Zulfiqar Avenue
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5A5853]">
                  High-net-worth suiting and groom clients rarely fill out generic contact forms. They search Google Maps, inspect Instagram craftsmanship, ask AI search assistants for trusted houses in DHA, and initiate a WhatsApp conversation. Every touchpoint must guide them seamlessly into the atelier.
                </p>
              </div>

              <div className="mt-8 space-y-6 border-t border-[#141413]/12 pt-8">
                <div>
                  <h3 className="text-base font-semibold text-[#141413]">
                    01. Google Business Profile, Local SEO & AI Search (GEO / AIO)
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5A5853] leading-relaxed">
                    Structured local listings for DHA Phase 8 (Main Zulfiqar Avenue) and Phase 5 (Zamzama) with verified service categories, cloth photography, Schema.org entities, and post-fitting review velocity—built to earn organic discovery without making fabricated ranking guarantees.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#141413]">
                    02. Guided WhatsApp & DM Appointment Intake
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5A5853] leading-relaxed">
                    Streamlined enquiry routing into {CLIENT_PROFILE.whatsappDisplay} that captures garment category (Suit, Sherwani, Prince Coat, Shalwar Qameez), occasion timeline, and preferred DHA branch before the first phone call.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#141413]">
                    03. Overseas Diaspora Remote Consultation Flow
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5A5853] leading-relaxed">
                    Dedicated measurement-guide and video-consultation workflow for UK, UAE, and US families commissioning bespoke wedding wear ahead of their arrival in Karachi.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="overflow-hidden bg-[#1E1D1B] flex-1 min-h-[300px]">
                <img
                  src={assetUrl('src/assets/images/ahs_showroom_lounge_1798547040195.jpg')}
                  alt="Private bespoke menswear showroom interior with travertine cloth table"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bg-[#E9E7E2] border border-[#141413]/10 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#9A7B4F] font-semibold mb-4">
                  Mapped Client Conversion Journey
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <p className="font-mono-tabular text-[#9A7B4F]">Step 01</p>
                    <p className="mt-1 font-semibold text-[#141413]">Discovery</p>
                    <p className="mt-1 text-[#5A5853]">
                      IG Reels, DHA Meta Ad, or Google Maps search
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-[#9A7B4F]">Step 02</p>
                    <p className="mt-1 font-semibold text-[#141413]">Proof</p>
                    <p className="mt-1 text-[#5A5853]">
                      Cloth books, hand-basting film & verified reviews
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-[#9A7B4F]">Step 03</p>
                    <p className="mt-1 font-semibold text-[#141413]">Concierge</p>
                    <p className="mt-1 text-[#5A5853]">
                      Pre-qualified WhatsApp intake & fitting slot
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-[#9A7B4F]">Step 04</p>
                    <p className="mt-1 font-semibold text-[#141413]">Retention</p>
                    <p className="mt-1 text-[#5A5853]">
                      Measurement archive & seasonal wardrobe invites
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 06: CONTENT, CAMPAIGNS AND CUSTOMER RETENTION */}
      <section
        id="chapter-06"
        className="bg-[#141413] text-[#F5F4F1] border-b border-[#F5F4F1]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
                Chapter 06 · Content & Retention Engine
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
                Six Editorial Pillars Built Around Craft, Not Clutter
              </h2>
              <p className="mt-4 text-sm text-[#F5F4F1]/75 leading-relaxed">
                A bespoke house should never look like a discount menswear feed. Every frame reinforces quiet architectural restraint across western suiting, ceremonial sherwanis, and curated house fragrances.
              </p>

              <div className="mt-8 overflow-hidden bg-[#1E1D1B]">
                <img
                  src={assetUrl('src/assets/images/ahs_sherwani_editorial_1798547041941.jpg')}
                  alt="Bespoke charcoal and ivory embroidered sherwani and prince coat in stone gallery"
                  className="w-full aspect-[3/4] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {CONTENT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="bg-[#1E1D1B] border border-[#F5F4F1]/10 p-6"
                  >
                    <p className="font-mono-tabular text-xs text-[#C5A572]">
                      {pillar.index} · {pillar.format}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#F5F4F1]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F5F4F1]/75 leading-relaxed">
                      {pillar.narrativePurpose}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#F5F4F1]/10 space-y-1 text-xs text-[#F5F4F1]/65">
                      {pillar.exampleAngles.map((angle) => (
                        <p key={angle}>· {angle}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Seasonal & Retention Architecture */}
              <div className="mt-8 bg-[#1E1D1B] border border-[#C5A572]/30 p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C5A572] font-semibold">
                  Year-Round Campaign & Retention Cadence
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                  <div>
                    <h4 className="font-semibold text-[#F5F4F1]">
                      Karachi Wedding & Barat Windows
                    </h4>
                    <p className="mt-1.5 text-[#F5F4F1]/75 leading-relaxed">
                      Pre-book groom consultations 10–14 weeks ahead of peak winter & festive wedding months with coordinated groomsmen packages.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#F5F4F1]">
                      Executive & Eid Capsule Drops
                    </h4>
                    <p className="mt-1.5 text-[#F5F4F1]/75 leading-relaxed">
                      Private swatch previews for existing measurement-archive clients ahead of Eid-ul-Fitr, Eid-ul-Adha, and autumn suiting arrivals.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#F5F4F1]">
                      Discreet Tastemaker Advocacy
                    </h4>
                    <p className="mt-1.5 text-[#F5F4F1]/75 leading-relaxed">
                      Selective documentary features with real grooms, architects, and Karachi business leaders rather than mass influencer gifting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 07: COMMERCIAL SCOPE, ROADMAP & ADD-ONS */}
      <section
        id="chapter-07"
        className="bg-[#E9E7E2] text-[#141413] border-b border-[#141413]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#9A7B4F] mb-3">
              Chapter 07 · 90-Day Roadmap & Tailored Commercial Scope
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#141413] headline-balance">
              Phased Execution Built Around Your Atelier Capacity
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A5853]">
              Commercial retainer fees and monthly paid media allocation are finalised directly with AHS leadership based on shoot frequency, branch coverage, and selected optional sprints below.
            </p>
          </div>

          {/* 90-Day Roadmap */}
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
                  <p className="mt-3 text-sm text-[#5A5853] leading-relaxed">
                    {phase.summary}
                  </p>
                </div>
                <ul className="mt-6 pt-4 border-t border-[#141413]/10 space-y-2 text-xs text-[#141413]">
                  {phase.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#9A7B4F]">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive Commercial Scope Configurator */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#F5F4F1] border border-[#141413]/10 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] font-semibold">
                Interactive Scope Builder · Optional Add-On Sprints
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#141413]">
                Customise Optional Growth Modules
              </h3>
              <p className="mt-2 text-sm text-[#5A5853]">
                Toggle any optional module below to include it in your consultation summary and downloadable PDF brief.
              </p>

              <div className="mt-6 divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
                {COMMERCIAL_ADDONS.map((addon) => {
                  const isAdded = selectedAddOns.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="pr-4">
                        <p className="text-xs text-[#9A7B4F] font-medium">
                          {addon.category} · {addon.deliverableUnit} · {addon.recommendedPhase}
                        </p>
                        <h4 className="mt-1 text-base font-semibold text-[#141413]">
                          {addon.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#5A5853] leading-relaxed">
                          {addon.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleAddOn(addon.id)}
                        aria-pressed={isAdded}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isAdded
                            ? 'bg-[#141413] text-[#F5F4F1] border-[#141413]'
                            : 'bg-transparent text-[#141413] border-[#141413]/25 hover:border-[#141413]'
                        }`}
                      >
                        {isAdded && <Check className="w-3.5 h-3.5 text-[#C5A572]" />}
                        <span>{isAdded ? 'Included in Scope' : 'Include Module'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="lg:col-span-5 bg-[#141413] text-[#F5F4F1] p-6 sm:p-8"
              data-testid="scope-summary"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#C5A572] font-semibold">
                Commercial Terms & Schedule
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#F5F4F1]">
                Tailored Partnership Summary
              </h3>

              <div className="mt-6 space-y-4 text-sm border-t border-b border-[#F5F4F1]/12 py-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#F5F4F1]/70">Core Growth Layers</span>
                  <span className="font-mono-tabular font-medium text-[#F5F4F1]">
                    {scopeSummary.coreCount} Services
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#F5F4F1]/70">Selected Add-On Modules</span>
                  <span className="font-mono-tabular font-medium text-[#C5A572]">
                    {scopeSummary.selectedAddOns.length} Selected
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#F5F4F1]/70">Total Active Workstreams</span>
                  <span className="font-mono-tabular font-semibold text-[#F5F4F1]">
                    {scopeSummary.totalWorkstreams} Workstreams
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#F5F4F1]/70">Initial Engagement Horizon</span>
                  <span className="font-mono-tabular text-[#F5F4F1]">
                    90-Day Foundation (Confirming)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#F5F4F1]/70">Retainer & Media Budget</span>
                  <span className="text-[#C5A572] text-right">
                    Finalised in Consultation
                  </span>
                </div>
              </div>

              {scopeSummary.selectedAddOns.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs text-[#F5F4F1]/60 mb-2">
                    Included Optional Modules:
                  </p>
                  <ul className="space-y-1 text-xs text-[#C5A572]">
                    {scopeSummary.selectedAddOns.map((item) => (
                      <li key={item.id}>· {item.title}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-5 text-xs text-[#F5F4F1]/65 leading-relaxed">
                Paid advertising spend is billed directly to client ad accounts with 100% transparent reporting—separate from Rex Media’s creative & management retainer.
              </p>

              <button
                type="button"
                onClick={onOpenBooking}
                className="mt-6 w-full px-5 py-3 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors cursor-pointer"
              >
                Confirm Scope in Private Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 08: NEXT STEPS & PARTNERSHIP INITIATION */}
      <section
        id="chapter-08"
        className="bg-[#141413] text-[#F5F4F1]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
                Chapter 08 · Next Steps & Partnership Initiation
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
                Ready to Bring AHS - House of Bespoke’s Craft Standard Online
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#F5F4F1]/75 leading-relaxed max-w-2xl">
                Our recommended next step is a 30-minute private strategy review with the Rex Media team to verify live account metrics, walk through the Phase 8 production calendar, and finalise your commercial schedule.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-3.5 text-sm font-medium bg-[#C5A572] text-[#141413] hover:bg-[#d4b686] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Private Consultation
                </button>

                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#F5F4F1]/25 text-[#F5F4F1] hover:border-[#C5A572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C5A572]" />
                  <span>
                    {pdfDownloaded
                      ? 'PDF Dossier Downloaded'
                      : 'Download PDF Proposal'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1E1D1B] border border-[#F5F4F1]/12 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C5A572] font-semibold">
                Direct Agency Concierge
              </p>
              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={AGENCY_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#C5A572]" />
                    <span>WhatsApp Rex Media</span>
                  </span>
                  <span className="font-mono-tabular text-xs text-[#F5F4F1]/70">
                    {AGENCY_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={AGENCY_CONFIG.phoneHref}
                  className="flex items-center justify-between py-3 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C5A572]" />
                    <span>Direct Telephone</span>
                  </span>
                  <span className="font-mono-tabular text-xs text-[#F5F4F1]/70">
                    {AGENCY_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${AGENCY_CONFIG.email}?subject=AHS%20House%20of%20Bespoke%20Growth%20Proposal`}
                  className="flex items-center justify-between py-3 border-b border-[#F5F4F1]/10 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#C5A572]" />
                    <span>Email Strategy Team</span>
                  </span>
                  <span className="text-xs text-[#F5F4F1]/70">
                    {AGENCY_CONFIG.email}
                  </span>
                </a>

                <a
                  href={AGENCY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3 hover:text-[#C5A572] transition-colors"
                >
                  <span className="inline-flex items-center gap-3">
                    <ArrowUpRight className="w-4 h-4 text-[#C5A572]" />
                    <span>Instagram</span>
                  </span>
                  <span className="text-xs text-[#F5F4F1]/70">
                    {AGENCY_CONFIG.instagramHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Footer with Seamless Brand Lockup & Replay Intro */}
          <footer className="mt-16 pt-8 border-t border-[#F5F4F1]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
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
                <span>Replay Atelier Intro</span>
              </button>
              <span>Prepared exclusively for {CLIENT_PROFILE.name}</span>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
