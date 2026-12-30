import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { SCRATCH_INSIGHT_CARD } from '../data/proposalData';
import {
  calculateScratchRevealPercent,
  shouldRevealScratchOffer,
} from '../utils/proposalLogic';
import { atelierAudio } from '../utils/atelierAudio';

interface AtelierScratchRevealProps {
  onRevealChange?: (revealed: boolean) => void;
}

export function AtelierScratchReveal({
  onRevealChange,
}: AtelierScratchRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);

  const [percentCleared, setPercentCleared] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(300, Math.round(rect.width));
    const height = Math.max(190, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#9A7B4F');
    grad.addColorStop(0.28, '#DFC495');
    grad.addColorStop(0.55, '#C5A572');
    grad.addColorStop(0.82, '#E5CE9E');
    grad.addColorStop(1, '#8C6E42');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(20, 20, 19, 0.07)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.45, height);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(20, 20, 19, 0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);
    ctx.strokeStyle = 'rgba(245, 244, 241, 0.4)';
    ctx.strokeRect(17, 17, width - 34, height - 34);

    ctx.fillStyle = '#141413';
    ctx.textAlign = 'center';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('STRATEGIC DIRECTION', width / 2, height / 2 - 22);

    ctx.font = '500 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(
      'Scratch to Reveal Our Winning Thesis',
      width / 2,
      height / 2 + 8,
    );

    ctx.fillStyle = 'rgba(20, 20, 19, 0.72)';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      'Drag across the brushed brass seal',
      width / 2,
      height / 2 + 34,
    );
    ctx.restore();
  }, []);

  useEffect(() => {
    paintFoil();
    const handleResize = () => {
      if (!revealed) {
        paintFoil();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintFoil, revealed]);

  const measureCoverage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let sampled = 0;
    const stride = 24;
    for (let i = 3; i < imageData.length; i += 4 * stride) {
      sampled += 1;
      if (imageData[i] < 128) {
        cleared += 1;
      }
    }

    const pct = calculateScratchRevealPercent(cleared, sampled);
    setPercentCleared(pct);

    if (!revealed && shouldRevealScratchOffer(pct)) {
      setRevealed(true);
      onRevealChange?.(true);
      atelierAudio.playAtelierReveal();
    }
  }, [onRevealChange, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44 * scaleX;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22 * scaleX, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 6 === 0) {
      measureCoverage();
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    atelierAudio.playTick(720, 0.03);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureCoverage();
  };

  const handleInstantReveal = () => {
    setPercentCleared(100);
    setRevealed(true);
    onRevealChange?.(true);
    atelierAudio.playAtelierReveal();
  };

  const handleResetFoil = () => {
    setRevealed(false);
    setPercentCleared(0);
    onRevealChange?.(false);
    requestAnimationFrame(() => paintFoil());
  };

  return (
    <div
      className="bg-[#141413] text-[#F5F4F1] border border-[#141413]/15 p-6 sm:p-8"
      data-testid="scratch-reveal-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F5F4F1]/12">
        <div>
          <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#C5A572]">
            Atelier Positioning Reveal
          </p>
          <h3 className="mt-1 font-display text-2xl font-medium text-[#F5F4F1]">
            The Lane AHS Can Own First
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs text-[#F5F4F1]/70">
            {revealed ? '100% Unlocked' : `${percentCleared}% Revealed`}
          </span>
          {revealed ? (
            <button
              type="button"
              onClick={handleResetFoil}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#F5F4F1]/20 text-[#F5F4F1]/80 hover:border-[#C5A572] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Foil</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleInstantReveal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium border border-[#C5A572]/50 text-[#C5A572] hover:bg-[#C5A572] hover:text-[#141413] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reveal Thesis</span>
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative mt-5 min-h-[196px] bg-[#1E1D1B] border border-[#C5A572]/35 overflow-hidden select-none"
      >
        <div
          className="relative z-10 p-6 sm:p-8 flex flex-col justify-between min-h-[196px]"
          data-testid="scratch-insight-content"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#C5A572]">
              <CheckCircle2 className="w-4 h-4" />
              <span>{SCRATCH_INSIGHT_CARD.eyebrow}</span>
            </p>
            <h4 className="mt-2.5 font-display text-2xl sm:text-3xl font-medium text-[#F5F4F1] leading-snug">
              {SCRATCH_INSIGHT_CARD.title}
            </h4>
            <p className="mt-2 text-sm text-[#F5F4F1]/80 leading-relaxed max-w-3xl">
              {SCRATCH_INSIGHT_CARD.description}
            </p>
          </div>
          <p className="mt-4 pt-3 border-t border-[#F5F4F1]/10 text-xs text-[#F5F4F1]/60">
            {SCRATCH_INSIGHT_CARD.note}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          aria-label="Scratch brass foil surface to reveal AHS strategic thesis"
          className={`absolute inset-0 z-20 w-full h-full touch-none cursor-crosshair transition-opacity duration-500 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
