import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_PROFILE } from '../data/proposalData';
import {
  validateConsultationForm,
  type ConsultationFormInput,
} from '../utils/proposalLogic';
import { BrandLockup } from './SeamlessLogos';

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  selectedAddOnCount: number;
}

export function ConsultationModal({
  open,
  onClose,
  selectedAddOnCount,
}: ConsultationModalProps) {
  const [form, setForm] = useState<ConsultationFormInput>({
    fullName: '',
    roleOrCompany: 'AHS - House of Bespoke',
    phoneOrWhatsapp: '',
    preferredFocus: 'Full 8-Layer Partnership (90-Day Foundation)',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ConsultationFormInput, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateConsultationForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141413]/80"
    >
      <div className="relative w-full max-w-xl bg-[#F5F4F1] text-[#141413] border border-[#141413]/15 p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#141413]/10">
          <BrandLockup surface="light" size="sm" />
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close consultation modal"
            className="p-2 text-[#5A5853] hover:text-[#141413] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8" data-testid="booking-confirmation">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#9A7B4F] mb-3">
              <CheckCircle2 className="w-5 h-5" />
              <span>Consultation Request Recorded</span>
            </div>
            <h2
              id="consultation-modal-title"
              className="font-display text-3xl font-medium text-[#141413]"
            >
              Thank you, {form.fullName.trim()}.
            </h2>
            <p className="mt-3 text-sm text-[#5A5853] leading-relaxed">
              Your private strategy session details for {CLIENT_PROFILE.name} ({selectedAddOnCount} optional add-on modules included) are ready. For immediate scheduling with Rex Media, open WhatsApp directly below.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`${AGENCY_CONFIG.whatsappHref}?text=${encodeURIComponent(
                  `Hello Rex Media, this is ${form.fullName} regarding the ${CLIENT_PROFILE.name} growth proposal (${form.preferredFocus}).`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#141413] text-[#F5F4F1] hover:bg-[#9A7B4F] hover:text-[#141413] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-3 text-sm font-medium border border-[#141413]/25 text-[#141413] hover:border-[#141413] transition-colors cursor-pointer"
              >
                Return to Proposal
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9A7B4F] font-semibold">
                Private Strategy Session
              </p>
              <h2
                id="consultation-modal-title"
                className="mt-1 font-display text-3xl font-medium text-[#141413]"
              >
                Schedule Your Atelier Growth Review
              </h2>
              <p className="mt-1.5 text-xs text-[#5A5853]">
                8 Core Layers + {selectedAddOnCount} Optional Modules Selected
              </p>
            </div>

            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-medium text-[#141413] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="booking-name"
                type="text"
                value={form.fullName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, fullName: e.target.value }))
                }
                placeholder="e.g. Hamza Tariq"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/20 text-[#141413] focus:outline-none focus:border-[#9A7B4F]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-role"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  Role / Branch
                </label>
                <input
                  id="booking-role"
                  type="text"
                  value={form.roleOrCompany}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, roleOrCompany: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/20 text-[#141413] focus:outline-none focus:border-[#9A7B4F]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#141413] mb-1.5"
                >
                  WhatsApp or Phone *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={form.phoneOrWhatsapp}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      phoneOrWhatsapp: e.target.value,
                    }))
                  }
                  placeholder="+92 3XX XXXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/20 text-[#141413] focus:outline-none focus:border-[#9A7B4F]"
                />
                {errors.phoneOrWhatsapp && (
                  <p className="mt-1 text-xs text-red-700" role="alert">
                    {errors.phoneOrWhatsapp}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-focus"
                className="block text-xs font-medium text-[#141413] mb-1.5"
              >
                Preferred Partnership Focus
              </label>
              <select
                id="booking-focus"
                value={form.preferredFocus}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, preferredFocus: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/20 text-[#141413] focus:outline-none focus:border-[#9A7B4F]"
              >
                <option value="Full 8-Layer Partnership (90-Day Foundation)">
                  Full 8-Layer Partnership (90-Day Foundation)
                </option>
                <option value="Atelier Production & Instagram Stewardship">
                  Atelier Production & Instagram Stewardship
                </option>
                <option value="Paid Acquisition & Diaspora Wedding Funnel">
                  Paid Acquisition & Diaspora Wedding Funnel
                </option>
                <option value="Local SEO, Google Maps & Conversion Funnel">
                  Local SEO, Google Maps & Conversion Funnel
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-medium text-[#141413] mb-1.5"
              >
                Atelier Priorities or Upcoming Collection Dates
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={form.notes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Share upcoming wedding season launches, Phase 8 shoot availability, or targets..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#141413]/20 text-[#141413] focus:outline-none focus:border-[#9A7B4F]"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={AGENCY_CONFIG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-[#5A5853] hover:text-[#141413] underline underline-offset-4"
              >
                Or message {AGENCY_CONFIG.phoneDisplay} directly
              </a>
              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium bg-[#141413] text-[#F5F4F1] hover:bg-[#9A7B4F] hover:text-[#141413] transition-colors cursor-pointer"
              >
                Confirm Strategy Call
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
