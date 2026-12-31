import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface BookControlsProps {
  currentSpread: number;
  totalSpreads: number;
  spreadLabel: string;
  isAutoPlaying: boolean;
  autoPlayCycleKey: number;
  autoPlayDurationMs: number;
  soundEnabled: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (spread: number) => void;
  onToggleAutoPlay: () => void;
  onToggleSound: () => void;
}

export function BookControls({
  currentSpread,
  totalSpreads,
  spreadLabel,
  isAutoPlaying,
  autoPlayCycleKey,
  autoPlayDurationMs,
  soundEnabled,
  onPrev,
  onNext,
  onJump,
  onToggleAutoPlay,
  onToggleSound,
}: BookControlsProps) {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[980px] flex-col items-center gap-2.5 px-4 pb-5 pt-2 sm:px-6 sm:pb-6">
      {/* Subtle auto-play pacing bar */}
      <div className="h-[3px] w-full max-w-[420px] overflow-hidden rounded-full bg-[#dcc2db]/50">
        {isAutoPlaying ? (
          <div
            key={autoPlayCycleKey}
            style={{ animationDuration: `${autoPlayDurationMs}ms` }}
            className="reel-progress-fill h-full w-full bg-gradient-to-r from-[#e06d9d] to-[#9b77c8]"
          />
        ) : (
          <div
            style={{
              width: `${((currentSpread + 1) / Math.max(1, totalSpreads)) * 100}%`,
            }}
            className="h-full bg-[#df80ab] transition-all duration-500"
          />
        )}
      </div>

      {/* Minimalist control bar */}
      <div className="flex w-full max-w-[680px] items-center justify-between gap-4">
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentSpread === 0}
            aria-label="Previous page"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5a3556] transition-colors hover:bg-white/75 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50"
          >
            <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute page turn sound' : 'Enable page turn sound'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#7a5476] transition-colors hover:bg-white/75 hover:text-[#3a2637] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" strokeWidth={1.85} />
            ) : (
              <VolumeX className="h-4 w-4" strokeWidth={1.85} />
            )}
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Book pages">
            {Array.from({ length: totalSpreads }).map((_, idx) => {
              const active = idx === currentSpread;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to page ${idx + 1}`}
                  onClick={() => onJump(idx)}
                  className={`cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50 ${
                    active
                      ? 'h-[7px] w-5 bg-[#e06d9d]'
                      : 'h-[7px] w-[7px] bg-[#cfaec9] hover:bg-[#a978c2]'
                  }`}
                />
              );
            })}
          </div>
          <p className="max-w-full truncate font-sans text-[11px] font-medium text-[#684a63]">
            {spreadLabel}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleAutoPlay}
            aria-label={isAutoPlaying ? 'Pause automatic playback' : 'Play automatic flip'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5a3556] transition-colors hover:bg-white/75 hover:text-[#d05288] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50"
          >
            {isAutoPlaying ? (
              <Pause className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Play className="h-4 w-4 translate-x-[0.5px]" strokeWidth={2} />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentSpread === totalSpreads - 1}
            aria-label="Next page"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5a3556] transition-colors hover:bg-white/75 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50"
          >
            <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      <p className="hidden text-[11px] text-[#8f6f8a] sm:block">
        Click or drag any page corner to turn · Use arrow keys to browse
      </p>
    </div>
  );
}
