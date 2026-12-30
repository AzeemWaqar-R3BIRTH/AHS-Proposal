import {
  GROWTH_STATIONS,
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

export function getMonthlyDeliverableTotals(): {
  reels: number;
  staticAndCarousel: number;
  totalAssets: number;
  growthLayers: number;
} {
  return {
    reels: 12,
    staticAndCarousel: 8,
    totalAssets: 20,
    growthLayers: GROWTH_STATIONS.length,
  };
}

export function calculateScratchRevealPercent(
  clearedCount: number,
  totalSampled: number,
): number {
  if (totalSampled <= 0 || clearedCount <= 0) {
    return 0;
  }
  return Math.min(100, Math.round((clearedCount / totalSampled) * 100));
}

export function shouldRevealScratchOffer(
  percentCleared: number,
  threshold = 40,
): boolean {
  return percentCleared >= threshold;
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
