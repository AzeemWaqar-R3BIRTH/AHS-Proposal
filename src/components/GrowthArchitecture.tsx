import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GROWTH_STATIONS,
  type GrowthCategory,
} from '../data/proposalData';
import {
  filterGrowthStations,
  getAdjacentStationId,
} from '../utils/proposalLogic';
import { atelierAudio } from '../utils/atelierAudio';

const CATEGORIES: GrowthCategory[] = [
  'All',
  'Demand & Awareness',
  'Content & Creative',
  'Trust & Discovery',
  'Conversion & Retention',
];

export function GrowthArchitecture() {
  const [selectedCategory, setSelectedCategory] = useState<GrowthCategory>('All');
  const [activeStationId, setActiveStationId] = useState<string>(
    GROWTH_STATIONS[0].id,
  );
  const [exploded, setExploded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(atelierAudio.isEnabled());

  const visibleStations = filterGrowthStations(GROWTH_STATIONS, selectedCategory);
  const activeStation =
    GROWTH_STATIONS.find((s) => s.id === activeStationId) ?? GROWTH_STATIONS[0];

  const handleCategoryChange = (cat: GrowthCategory) => {
    setSelectedCategory(cat);
    atelierAudio.playTick(480, 0.05);
    const matching = filterGrowthStations(GROWTH_STATIONS, cat);
    if (matching.length > 0 && !matching.some((s) => s.id === activeStationId)) {
      setActiveStationId(matching[0].id);
    }
  };

  const handleSelectStation = (id: string) => {
    setActiveStationId(id);
    atelierAudio.playTick(560, 0.06);
  };

  const handleStep = (direction: 'prev' | 'next') => {
    const pool = visibleStations.length > 0 ? visibleStations : GROWTH_STATIONS;
    const nextId = getAdjacentStationId(pool, activeStationId, direction);
    handleSelectStation(nextId);
  };

  const handleReset = () => {
    setSelectedCategory('All');
    setExploded(false);
    setActiveStationId(GROWTH_STATIONS[0].id);
    atelierAudio.playTick(392, 0.07);
  };

  const handleSoundToggle = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    atelierAudio.setEnabled(next);
  };

  return (
    <section
      id="chapter-04"
      className="bg-[#141413] text-[#F5F4F1] border-b border-[#F5F4F1]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F5F4F1]/12">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#C5A572] mb-3">
              Chapter 04 · Interactive Eight-Layer Growth Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F4F1] headline-balance">
              How Eight Interlocking Disciplines Compound Private Fitting Demand
            </h2>
          </div>
          <p className="text-sm text-[#F5F4F1]/70 max-w-md leading-relaxed">
            Select any station on the bespoke atelier pattern blueprint—or filter by strategic layer—to inspect the problem solved, monthly deliverables, and measurement indicators.
          </p>
        </div>

        {/* Interactive Filter & Atelier Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter growth layers"
            className="flex flex-wrap items-center gap-1.5 bg-[#1E1D1B] p-1 border border-[#F5F4F1]/12"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C5A572] text-[#141413]'
                      : 'text-[#F5F4F1]/75 hover:text-[#F5F4F1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExploded((prev) => !prev);
                atelierAudio.playTick(620, 0.06);
              }}
              aria-pressed={exploded}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                exploded
                  ? 'bg-[#C5A572] text-[#141413] border-[#C5A572]'
                  : 'bg-[#1E1D1B] text-[#F5F4F1] border-[#F5F4F1]/15 hover:border-[#C5A572]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{exploded ? 'Assemble Layers' : 'Explode Layers'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1E1D1B] text-[#F5F4F1]/85 border border-[#F5F4F1]/15 hover:border-[#F5F4F1]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset View</span>
            </button>

            <button
              type="button"
              onClick={handleSoundToggle}
              aria-label={soundEnabled ? 'Mute sound feedback' : 'Enable sound feedback'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1E1D1B] text-[#F5F4F1]/85 border border-[#F5F4F1]/15 hover:border-[#C5A572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#C5A572]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#F5F4F1]/60" />
              )}
              <span>{soundEnabled ? 'Audio On' : 'Audio Off'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Blueprint Stage + Live Information Panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Bespoke Tailoring Pattern Blueprint */}
          <div className="lg:col-span-7 bg-[#1B1A18] border border-[#F5F4F1]/12 p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#F5F4F1]/60 pb-4 border-b border-[#F5F4F1]/10">
              <span>AHS Sartorial Growth Blueprint · Interactive Pattern</span>
              <span className="font-mono-tabular">
                {visibleStations.length} of {GROWTH_STATIONS.length} Active Stations
              </span>
            </div>

            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] my-4 overflow-hidden">
              {/* Architectural Pattern Draft SVG */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="tailor-grid"
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(245,244,241,0.05)"
                      strokeWidth="0.25"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#tailor-grid)" />

                {/* Bespoke Jacket Pattern Drafting Silhouette */}
                <g
                  className="transition-transform duration-500"
                  style={{
                    transform: exploded ? 'scale(0.92)' : 'scale(1)',
                    transformOrigin: '50% 50%',
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="34"
                    fill="none"
                    stroke="rgba(197,165,114,0.22)"
                    strokeWidth="0.3"
                    strokeDasharray="1.2 1.2"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="21"
                    fill="none"
                    stroke="rgba(245,244,241,0.12)"
                    strokeWidth="0.25"
                  />
                  {/* Tailored Jacket Front Pattern Lines */}
                  <path
                    d="M 38 34 L 45 29 L 50 38 L 55 29 L 62 34 L 66 47 L 62 70 L 38 70 L 34 47 Z"
                    fill="rgba(245,244,241,0.03)"
                    stroke="rgba(197,165,114,0.45)"
                    strokeWidth="0.4"
                  />
                  <path
                    d="M 45 29 L 50 48 L 55 29"
                    fill="none"
                    stroke="rgba(245,244,241,0.35)"
                    strokeWidth="0.35"
                  />
                  <line
                    x1="50"
                    y1="48"
                    x2="50"
                    y2="70"
                    stroke="rgba(197,165,114,0.4)"
                    strokeWidth="0.3"
                    strokeDasharray="0.9 0.9"
                  />
                </g>

                {/* Interlocking Golden Thread Connections */}
                {GROWTH_STATIONS.map((station) => {
                  const posX =
                    station.coordinates.x +
                    (exploded ? station.explodedOffset.x : 0);
                  const posY =
                    station.coordinates.y +
                    (exploded ? station.explodedOffset.y : 0);
                  const isActive = station.id === activeStation.id;
                  const isVisible =
                    selectedCategory === 'All' ||
                    station.classification === selectedCategory;

                  return (
                    <line
                      key={`line-${station.id}`}
                      x1="50"
                      y1="50"
                      x2={posX}
                      y2={posY}
                      stroke={
                        isActive
                          ? '#C5A572'
                          : isVisible
                            ? 'rgba(245,244,241,0.22)'
                            : 'rgba(245,244,241,0.06)'
                      }
                      strokeWidth={isActive ? '0.55' : '0.25'}
                      strokeDasharray={isActive ? undefined : '1 1'}
                    />
                  );
                })}
              </svg>

              {/* Center Atelier Emblem */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center px-3 py-2 bg-[#141413]/85 border border-[#C5A572]/30">
                  <p className="font-mono-tabular text-[10px] tracking-[0.2em] uppercase text-[#C5A572]">
                    AHS Core
                  </p>
                  <p className="font-display text-sm sm:text-base text-[#F5F4F1]">
                    Private Fitting Engine
                  </p>
                </div>
              </div>

              {/* 8 Interactive Station Nodes */}
              {GROWTH_STATIONS.map((station) => {
                const posX =
                  station.coordinates.x +
                  (exploded ? station.explodedOffset.x : 0);
                const posY =
                  station.coordinates.y +
                  (exploded ? station.explodedOffset.y : 0);
                const isActive = station.id === activeStation.id;
                const isFilteredIn =
                  selectedCategory === 'All' ||
                  station.classification === selectedCategory;

                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => handleSelectStation(station.id)}
                    aria-label={`${station.index}. ${station.name}`}
                    aria-pressed={isActive}
                    style={{
                      left: `${posX}%`,
                      top: `${posY}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute min-w-[44px] min-h-[44px] px-2.5 py-1.5 text-left transition-all duration-300 cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A572] ${
                      isActive
                        ? 'z-20 bg-[#C5A572] text-[#141413] border-[#F5F4F1] shadow-lg'
                        : isFilteredIn
                          ? 'z-10 bg-[#141413] text-[#F5F4F1] border-[#F5F4F1]/25 hover:border-[#C5A572]'
                          : 'z-0 bg-[#141413]/50 text-[#F5F4F1]/30 border-[#F5F4F1]/10'
                    }`}
                  >
                    <span className="block font-mono-tabular text-[11px] font-medium leading-none">
                      {station.index}
                    </span>
                    <span className="hidden sm:block mt-1 text-[11px] font-medium leading-tight whitespace-nowrap">
                      {station.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Station Strip + Prev/Next Controls */}
            <div className="pt-4 border-t border-[#F5F4F1]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {GROWTH_STATIONS.map((station) => {
                  const isActive = station.id === activeStation.id;
                  const isDimmed =
                    selectedCategory !== 'All' &&
                    station.classification !== selectedCategory;
                  return (
                    <button
                      key={`pill-${station.id}`}
                      type="button"
                      onClick={() => handleSelectStation(station.id)}
                      aria-label={`Select station ${station.index}: ${station.name}`}
                      className={`w-9 h-9 font-mono-tabular text-xs border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C5A572] text-[#141413] border-[#C5A572] font-semibold'
                          : isDimmed
                            ? 'bg-transparent text-[#F5F4F1]/25 border-[#F5F4F1]/10'
                            : 'bg-[#141413] text-[#F5F4F1]/80 border-[#F5F4F1]/20 hover:border-[#C5A572]'
                      }`}
                    >
                      {station.index}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep('prev')}
                  aria-label="Previous station"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#141413] text-[#F5F4F1] border border-[#F5F4F1]/20 hover:border-[#C5A572] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('next')}
                  aria-label="Next station"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#141413] text-[#F5F4F1] border border-[#F5F4F1]/20 hover:border-[#C5A572] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live Selected Station Dossier */}
          <div
            className="lg:col-span-5 bg-[#F5F4F1] text-[#141413] p-6 sm:p-8 flex flex-col justify-between"
            data-testid="station-dossier"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#5A5853] pb-4 border-b border-[#141413]/12">
                <span className="font-mono-tabular font-medium text-[#9A7B4F]">
                  Station {activeStation.index} · {activeStation.classification}
                </span>
                <span className="font-mono-tabular">8-Layer System</span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-medium text-[#141413] leading-tight">
                {activeStation.name}
              </h3>

              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9A7B4F] font-semibold">
                    Business Problem Solved
                  </p>
                  <p className="mt-1 text-[#141413] leading-relaxed">
                    {activeStation.businessProblemSolved}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5A5853] font-semibold">
                    Execution Strategy
                  </p>
                  <p className="mt-1 text-[#5A5853] leading-relaxed">
                    {activeStation.executionStrategy}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5A5853] font-semibold">
                    Monthly Activities
                  </p>
                  <ul className="mt-2 space-y-1.5 text-[#141413]">
                    {activeStation.monthlyActivities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5">
                        <span className="text-[#9A7B4F] font-mono-tabular text-xs pt-0.5">
                          —
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#141413]/12">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#9A7B4F] font-semibold">
                    Expected Commercial Contribution
                  </p>
                  <p className="mt-1 text-[#141413] font-medium leading-relaxed">
                    {activeStation.expectedCommercialContribution}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#141413]/12">
              <p className="text-xs uppercase tracking-[0.14em] text-[#5A5853] font-semibold mb-2">
                Measurement Indicators
              </p>
              <div className="space-y-1 text-xs text-[#5A5853]">
                {activeStation.measurementIndicators.map((kpi) => (
                  <p key={kpi}>· {kpi}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
