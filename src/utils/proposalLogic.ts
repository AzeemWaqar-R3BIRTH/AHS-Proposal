import {
  COMMERCIAL_ADDONS,
  GROWTH_STATIONS,
  type CommercialAddOn,
  type GrowthCategory,
  type GrowthStation,
} from '../data/proposalData';

export interface ConsultationFormInput {
  fullName: string;
  roleOrCompany: string;
  phoneOrWhatsapp: string;
  preferredFocus: string;
  notes: string;
}

export interface ConsultationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationFormInput, string>>;
}

export function filterGrowthStations(
  stations: GrowthStation[],
  category: GrowthCategory,
): GrowthStation[] {
  if (category === 'All') {
    return stations;
  }
  return stations.filter((station) => station.classification === category);
}

export function getAdjacentStationId(
  stations: GrowthStation[],
  currentId: string,
  direction: 'prev' | 'next',
): string {
  if (stations.length === 0) {
    return '';
  }
  const currentIndex = stations.findIndex((s) => s.id === currentId);
  if (currentIndex === -1) {
    return stations[0].id;
  }
  if (direction === 'next') {
    return stations[(currentIndex + 1) % stations.length].id;
  }
  return stations[(currentIndex - 1 + stations.length) % stations.length].id;
}

export function toggleScopeAddOn(selectedIds: string[], addOnId: string): string[] {
  if (selectedIds.includes(addOnId)) {
    return selectedIds.filter((id) => id !== addOnId);
  }
  return [...selectedIds, addOnId];
}

export function summarizeScopeSelection(
  selectedAddOnIds: string[],
  allAddOns: CommercialAddOn[] = COMMERCIAL_ADDONS,
  coreCount: number = GROWTH_STATIONS.length,
): {
  coreCount: number;
  selectedAddOns: CommercialAddOn[];
  totalWorkstreams: number;
  phasesCovered: string[];
} {
  const selectedAddOns = allAddOns.filter((item) => selectedAddOnIds.includes(item.id));
  const phases = Array.from(new Set(['Month 01–03 Core Retainer', ...selectedAddOns.map((a) => a.recommendedPhase)]));
  return {
    coreCount,
    selectedAddOns,
    totalWorkstreams: coreCount + selectedAddOns.length,
    phasesCovered: phases,
  };
}

export function validateConsultationForm(
  input: ConsultationFormInput,
): ConsultationValidationResult {
  const errors: Partial<Record<keyof ConsultationFormInput, string>> = {};
  const trimmedName = input.fullName.trim();
  const trimmedPhone = input.phoneOrWhatsapp.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsOnly = trimmedPhone.replace(/[^0-9]/g, '');
  if (digitsOnly.length < 7) {
    errors.phoneOrWhatsapp = 'Please enter a valid WhatsApp or phone number.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
