import { Camera, RotateCcw, X } from 'lucide-react';
import { MemoryEntry } from '../types/memoryBook';
import { PhotoFrame } from './PhotoFrame';

interface ChaptersDrawerProps {
  isOpen: boolean;
  memories: MemoryEntry[];
  currentSpread: number;
  onClose: () => void;
  onJumpToSpread: (spread: number) => void;
  onResetBook: () => void;
}

export function ChaptersDrawer({
  isOpen,
  memories,
  currentSpread,
  onClose,
  onJumpToSpread,
  onResetBook,
}: ChaptersDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[#3a2237]/38 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Scrapbook pages"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[350px] flex-col border-l-2 border-white bg-[#fff9f4] text-[#3a2637] shadow-[-20px_0_50px_rgba(92,50,86,0.2)]"
      >
        <div className="flex items-center justify-between border-b border-[#f0dce6] bg-[#fdf1f6] px-6 py-4">
          <h2 className="font-serif text-2xl font-bold leading-none">Pages</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pages drawer"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#684a63] hover:bg-white hover:text-[#3a2637]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {[
            { label: 'Front Cover', spread: 0, meta: 'Cover' },
            { label: 'Dedication & Index', spread: 1, meta: 'Open' },
          ].map((item) => {
            const active = currentSpread === item.spread;
            return (
              <button
                key={item.spread}
                type="button"
                onClick={() => {
                  onJumpToSpread(item.spread);
                  onClose();
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'bg-[#fae1ec] text-[#4a2645]'
                    : 'text-[#684a63] hover:bg-[#fcf0f6] hover:text-[#3a2637]'
                }`}
              >
                <span className="font-serif text-xl font-semibold">{item.label}</span>
                <span className="font-mono text-[10px] opacity-70">{item.meta}</span>
              </button>
            );
          })}

          <div className="my-2.5 h-[1px] bg-[#f2dce7]" />

          {memories.map((mem, idx) => {
            const targetSpread = idx + 2;
            const active = currentSpread === targetSpread;
            return (
              <button
                key={mem.id}
                type="button"
                onClick={() => {
                  onJumpToSpread(targetSpread);
                  onClose();
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                  active
                    ? 'bg-[#fae1ec] text-[#4a2645]'
                    : 'text-[#3a2637] hover:bg-[#fcf0f6]'
                }`}
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white bg-[#f8ecf3] shadow-sm">
                  {mem.imageUrl ? (
                    <PhotoFrame
                      src={mem.imageUrl}
                      alt={mem.caption}
                      captionTitle={mem.slotLabel}
                      fit={mem.fit || 'cover'}
                      className="h-full w-full"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#9b77c8]">
                      <Camera className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] text-[#9b77c8]">
                    {mem.slotLabel}
                  </p>
                  <p className="truncate font-serif text-lg font-bold leading-tight">
                    {mem.caption}
                  </p>
                </div>
              </button>
            );
          })}

          <div className="my-2.5 h-[1px] bg-[#f2dce7]" />

          {[
            { label: 'Collage & Letter', spread: memories.length + 2, meta: 'Love' },
            { label: 'Back Cover', spread: memories.length + 3, meta: 'End' },
          ].map((item) => {
            const active = currentSpread === item.spread;
            return (
              <button
                key={item.spread}
                type="button"
                onClick={() => {
                  onJumpToSpread(item.spread);
                  onClose();
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'bg-[#fae1ec] text-[#4a2645]'
                    : 'text-[#684a63] hover:bg-[#fcf0f6] hover:text-[#3a2637]'
                }`}
              >
                <span className="font-serif text-xl font-semibold">{item.label}</span>
                <span className="font-mono text-[10px] opacity-70">{item.meta}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-end border-t border-[#f0dce6] bg-[#fdf1f6] px-5 py-3.5">
          <button
            type="button"
            onClick={() => {
              onResetBook();
              onClose();
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#684a63] transition-colors hover:text-[#3a2637]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset original photos
          </button>
        </div>
      </aside>
    </div>
  );
}
