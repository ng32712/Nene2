import React from 'react';
import { ArrowRight, Camera, Pencil, RotateCcw, Upload } from 'lucide-react';
import { BookDedication, MemoryEntry } from '../types/memoryBook';
import { PhotoFrame } from './PhotoFrame';
import { MiniHeart, MiniSparkle, ScrapbookSticker } from './ScrapbookStickers';

const TAPE_CLASS: Record<'pink' | 'lilac' | 'cream', string> = {
  pink: 'washi-pink',
  lilac: 'washi-lilac',
  cream: 'washi-cream',
};

/* ---------- Front Hardcover ---------- */
export function FrontCoverFace({
  dedication,
  filledCount,
  onOpen,
}: {
  dedication: BookDedication;
  filledCount: number;
  onOpen: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open ${dedication.bookTitle}`}
      className="scrapbook-cover group relative flex h-full w-full cursor-pointer flex-col justify-between rounded-r-[12px] rounded-l-[3px] p-6 sm:p-9 shadow-[inset_10px_0_18px_rgba(120,70,115,0.22),inset_-2px_0_4px_rgba(255,255,255,0.55)]"
    >
      {/* Cute cloth spine crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[14px] w-[2px] bg-[#b98fb3]/35 shadow-[1px_0_0_rgba(255,255,255,0.45)]"
      />

      {/* Inner stitched scrapbook frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 bottom-4 left-8 rounded-[10px] border-2 border-dashed border-white/75 sm:top-6 sm:right-6 sm:bottom-6 sm:left-10"
      />

      {/* Cute top corner sticker doodles */}
      <div className="relative z-10 flex items-center justify-between pl-4 pt-1 sm:pl-5 sm:pt-2">
        <div className="flex items-center gap-1.5">
          <MiniHeart className="h-4 w-4 -rotate-12 text-[#e06d9d]" />
          <MiniSparkle className="h-3.5 w-3.5 text-[#9b77c8]" />
        </div>
        <span className="font-sans text-[10px] font-semibold tracking-[0.06em] text-[#6d486a]/85 sm:text-[11px]">
          {filledCount} / 6 photos
        </span>
      </div>

      {/* Centered Cream Label Sticker Card */}
      <div className="relative z-10 mx-auto w-[90%] rounded-xl border-[3px] border-white bg-[#fff9f2]/95 px-5 py-6 text-center shadow-[0_14px_30px_rgba(104,62,102,0.16)] sm:px-7 sm:py-8">
        {/* Washi tape strips holding the cover card */}
        <div
          aria-hidden="true"
          className="washi-pink pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px]"
        />

        <p className="font-sans text-[13px] font-medium text-[#8b62b3] sm:text-[14px]">
          for {dedication.herName}
        </p>

        <h1 className="mt-2 font-serif text-[clamp(2.1rem,4.4vw,3.3rem)] font-bold leading-[0.98] text-[#3a2637] text-balance">
          {dedication.bookTitle}
        </h1>

        <div className="mt-3 flex items-center justify-center gap-2 text-[#e06d9d]">
          <MiniSparkle className="h-3.5 w-3.5 text-[#b38add]" />
          <span className="font-serif text-lg font-medium text-[#684a63] sm:text-xl">
            from {dedication.yourName}
          </span>
          <MiniHeart className="h-3.5 w-3.5 text-[#e06d9d]" />
        </div>
      </div>

      {/* Bottom Open Cue */}
      <div className="relative z-10 flex items-center justify-between pl-4 pb-1 sm:pl-5 sm:pb-2">
        <div className="flex items-center gap-1">
          <MiniSparkle className="h-4 w-4 text-white/90" />
          <MiniHeart className="h-3 w-3 rotate-12 text-[#d86495]" />
        </div>
        <span className="cover-cue inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-[#5a3556] shadow-sm transition-colors group-hover:bg-white">
          Open scrapbook
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}

/* ---------- Inside Front Cover (Left Dedication Endpaper) ---------- */
export function InsideFrontCoverFace({
  dedication,
  onEditNames,
}: {
  dedication: BookDedication;
  onEditNames: () => void;
}) {
  return (
    <div className="scrapbook-paper relative flex h-full w-full flex-col justify-between p-5 text-[#3a2637] sm:p-8">
      <div aria-hidden="true" className="gutter-left pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-sans text-[11px] font-semibold tracking-[0.04em] text-[#8f6f8a]">
          made with love
        </span>
        <MiniHeart className="h-4 w-4 text-[#e06d9d]" />
      </div>

      <div className="relative z-10 mx-auto my-auto max-w-[260px] rounded-xl border-2 border-[#f2d6e4] bg-white/90 px-6 py-7 text-center shadow-[0_8px_22px_rgba(110,64,104,0.08)]">
        <div
          aria-hidden="true"
          className="washi-lilac pointer-events-none absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 rotate-2 rounded-[2px]"
        />
        <p className="font-sans text-[11px] font-semibold tracking-[0.06em] text-[#9b77c8]">
          this book belongs to
        </p>
        <p className="mt-2 font-serif text-3xl font-bold leading-tight text-[#3a2637]">
          {dedication.herName}
        </p>
        <div aria-hidden="true" className="mx-auto my-3 h-[2px] w-12 rounded-full bg-[#f5c8dc]" />
        <p className="font-sans text-xs text-[#684a63]">
          A tiny collection of cute, silly & favorite moments
        </p>
        <p className="mt-3 font-serif text-2xl font-semibold text-[#d25e8f]">
          from {dedication.yourName}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEditNames();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e3c3d6] bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-[#5c3957] transition-colors hover:bg-[#fceaf2] focus-visible:outline-none"
        >
          <Pencil className="h-3 w-3" />
          Personalize names
        </button>
      </div>
    </div>
  );
}

/* ---------- Cute Table of Contents (Opening Right Page) ---------- */
export function ContentsPageFace({
  memories,
  onJumpToMemory,
}: {
  memories: MemoryEntry[];
  onJumpToMemory: (memoryIndex: number) => void;
}) {
  return (
    <div className="scrapbook-paper-plain relative flex h-full w-full flex-col justify-between p-5 text-[#3a2637] sm:p-8">
      <div aria-hidden="true" className="gutter-right pointer-events-none absolute inset-0" />

      <div className="relative z-10">
        <div className="flex items-center gap-1.5">
          <MiniSparkle className="h-3.5 w-3.5 text-[#e06d9d]" />
          <span className="font-sans text-[11px] font-semibold tracking-[0.05em] text-[#9b77c8]">
            inside this book
          </span>
        </div>
        <h2 className="mt-1 font-serif text-3xl font-bold leading-none text-[#3a2637] sm:text-[34px]">
          Bestie Index
        </h2>
      </div>

      <ul className="relative z-10 my-auto space-y-2 py-2">
        {memories.map((mem, idx) => (
          <li key={mem.id}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onJumpToMemory(idx);
              }}
              className="group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-left transition-all hover:border-[#efd3e2] hover:bg-white/90 focus-visible:outline-none"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f8dce8] font-mono text-[10px] font-medium text-[#703d62]">
                  {idx + 1}
                </span>
                <span className="truncate font-serif text-[20px] font-semibold leading-none text-[#3a2637] group-hover:text-[#c94e82]">
                  {mem.caption}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[9px] text-[#8f6f8a]">
                {mem.imageUrl ? `p.${idx + 1}` : 'open'}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="relative z-10 flex items-center justify-between text-[10px] text-[#8f6f8a]">
        <span className="font-sans">Tap any row to flip straight there</span>
        <MiniHeart className="h-3.5 w-3.5 text-[#e89ec0]" />
      </div>
    </div>
  );
}

/* ---------- Memory Left Page: Big Upright Polaroid Photo ---------- */
export function MemoryPhotoPageFace({
  memory,
  onUploadPhoto,
}: {
  memory: MemoryEntry;
  onUploadPhoto: (memory: MemoryEntry) => void;
}) {
  const tapeClass = TAPE_CLASS[memory.tape || 'pink'];
  const tilt = memory.tiltDeg ?? -1.5;

  // Empty 6th Photo Slot!
  if (!memory.imageUrl) {
    return (
      <div className="scrapbook-paper relative flex h-full w-full flex-col items-center justify-center p-5 text-[#3a2637] sm:p-8">
        <div aria-hidden="true" className="gutter-left pointer-events-none absolute inset-0" />

        <div
          style={{ transform: `rotate(${tilt}deg)` }}
          className="relative flex w-full max-w-[300px] flex-col items-center rounded-[6px] bg-white p-3.5 pb-6 shadow-[0_14px_30px_rgba(98,58,96,0.14)] sm:p-4 sm:pb-7"
        >
          <div
            aria-hidden="true"
            className={`${tapeClass} pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[2px]`}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUploadPhoto(memory);
            }}
            className="group flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[4px] border-2 border-dashed border-[#ddb9d8] bg-gradient-to-br from-[#fdf1f6] via-[#f6effc] to-[#fff9f2] p-4 text-center transition-colors hover:border-[#d56e9c] hover:from-[#fce8f1] focus-visible:outline-none"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#b06bc4] shadow-sm transition-transform group-hover:scale-105">
              <Camera className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <p className="font-serif text-xl font-bold text-[#4a2e47]">
              Add photo #6 here
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f7d8e6] px-3 py-1 text-[10px] font-semibold text-[#6b395c]">
              <Upload className="h-3 w-3" />
              Choose picture
            </span>
          </button>

          <p className="mt-3 font-serif text-lg font-semibold text-[#684a63]">
            {memory.caption}
          </p>
        </div>
      </div>
    );
  }

  const isPortrait = memory.aspect === 'portrait';

  return (
    <div className="scrapbook-paper relative flex h-full w-full flex-col items-center justify-center p-4 text-[#3a2637] sm:p-6">
      <div aria-hidden="true" className="gutter-left pointer-events-none absolute inset-0" />

      {/* Subtle corner doodles that never overlap the photo */}
      <MiniSparkle className="pointer-events-none absolute top-4 left-4 h-4 w-4 text-[#c299e6]" />
      <MiniHeart className="pointer-events-none absolute right-5 bottom-4 h-3.5 w-3.5 rotate-12 text-[#ee95bc]" />

      {/* Polaroid card adapted to photo orientation so faces are never awkwardly cropped */}
      <div
        style={{ transform: `rotate(${tilt}deg)` }}
        className={`relative flex flex-col rounded-[6px] bg-white p-2.5 pb-4 shadow-[0_14px_30px_rgba(92,50,86,0.16)] sm:p-3 sm:pb-5 ${
          isPortrait ? 'h-[88%] max-h-[410px] aspect-[3/4]' : 'w-[94%] max-w-[390px]'
        }`}
      >
        {/* Pastel washi tape strip */}
        <div
          aria-hidden="true"
          className={`${tapeClass} pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 rounded-[2px]`}
        />

        <div
          className={`relative w-full overflow-hidden rounded-[3px] ${
            isPortrait ? 'flex-1 min-h-0' : 'aspect-[16/10]'
          }`}
        >
          <PhotoFrame
            src={memory.imageUrl}
            alt={memory.caption}
            captionTitle={memory.caption}
            fit={memory.fit || 'cover'}
            className="h-full w-full"
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between px-1">
          <span className="font-sans text-[11px] font-semibold text-[#9b77c8]">
            {memory.slotLabel.toLowerCase()}
          </span>
          <MiniHeart className="h-3.5 w-3.5 text-[#ea8ab4]" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Memory Right Page: Playful Caption & Sticker Accent ---------- */
export function MemoryStoryPageFace({
  memory,
  index,
  totalMemories,
  onEdit,
  onUploadPhoto,
}: {
  memory: MemoryEntry;
  index: number;
  totalMemories: number;
  onEdit: (memory: MemoryEntry) => void;
  onUploadPhoto: (memory: MemoryEntry) => void;
}) {
  return (
    <div className="scrapbook-paper-plain relative flex h-full w-full flex-col justify-between p-5 text-[#3a2637] sm:p-8">
      <div aria-hidden="true" className="gutter-right pointer-events-none absolute inset-0" />

      {/* Top row: slot label + subtle edit button */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#9b77c8]">
          {String(index + 1).padStart(2, '0')} / {String(totalMemories).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(memory);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#e7cddc] bg-white/85 px-2.5 py-1 text-[10px] font-medium text-[#684a63] transition-colors hover:bg-[#fceaf2] hover:text-[#3a2637] focus-visible:outline-none"
        >
          <Pencil className="h-2.5 w-2.5" />
          Edit
        </button>
      </div>

      {/* Center Sticker + Handwritten Caption */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center px-2">
        <div className="mb-4 -rotate-3 transition-transform duration-300 hover:rotate-2">
          <ScrapbookSticker kind={memory.sticker} />
        </div>

        <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] text-[#3a2637] text-balance">
          “{memory.caption}”
        </h2>

        <div className="mt-4 flex items-center justify-center gap-2">
          <MiniSparkle className="h-3.5 w-3.5 text-[#c79ee8]" />
          <span className="font-sans text-[12px] font-semibold text-[#c85a8a]">
            {memory.stickerTag}
          </span>
          <MiniSparkle className="h-3.5 w-3.5 text-[#f093bb]" />
        </div>

        {memory.note && (
          <p className="mt-4 max-w-[260px] rounded-lg bg-[#fdf1f6]/85 px-4 py-2.5 font-sans text-xs leading-relaxed text-[#5c3e58]">
            {memory.note}
          </p>
        )}

        {!memory.imageUrl && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUploadPhoto(memory);
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#e06d9d] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#cf5b8b] focus-visible:outline-none"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload 6th photo
          </button>
        )}
      </div>

      {/* Bottom cute doodles */}
      <div className="relative z-10 flex items-center justify-between text-[#8f6f8a]">
        <div className="flex items-center gap-1">
          <MiniHeart className="h-3 w-3 text-[#f0a2c5]" />
          <MiniHeart className="h-2.5 w-2.5 text-[#ceb2ec]" />
        </div>
        <span className="font-sans text-[11px] font-semibold text-[#9d7d99]">
          bestie edition
        </span>
      </div>
    </div>
  );
}

/* ---------- Final Spread Left: All Photos Mini Keepsake Grid + Heartfelt Note ---------- */
export function CollageLeftPageFace({
  dedication,
  memories,
  onJumpToMemory,
}: {
  dedication: BookDedication;
  memories: MemoryEntry[];
  onJumpToMemory: (memoryIndex: number) => void;
}) {
  return (
    <div className="scrapbook-paper relative flex h-full w-full flex-col justify-between p-4 text-[#3a2637] sm:p-7">
      <div aria-hidden="true" className="gutter-left pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex items-center justify-between">
        <h2 className="font-serif text-2xl font-bold text-[#3a2637] sm:text-3xl">
          All the Cutest Shots
        </h2>
        <MiniSparkle className="h-4 w-4 text-[#9b77c8]" />
      </div>

      <div className="relative z-10 my-auto grid grid-cols-3 gap-2 py-1.5 sm:gap-2.5">
        {memories.slice(0, 6).map((mem, idx) => (
          <button
            key={mem.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onJumpToMemory(idx);
            }}
            style={{ transform: `rotate(${idx % 2 === 0 ? -1.8 : 1.8}deg)` }}
            className="group cursor-pointer rounded-[4px] bg-white p-1 pb-2.5 shadow-[0_6px_14px_rgba(92,50,86,0.12)] transition-transform hover:scale-105 hover:rotate-0 focus-visible:outline-none sm:p-1.5 sm:pb-3"
            aria-label={`Jump to ${mem.slotLabel}`}
          >
            <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-[#fcf5f8]">
              {mem.imageUrl ? (
                <PhotoFrame
                  src={mem.imageUrl}
                  alt={mem.caption}
                  captionTitle={mem.slotLabel}
                  fit={mem.fit || 'cover'}
                  className="h-full w-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#ddb9d8] text-[#9b77c8]">
                  <Camera className="h-4 w-4" />
                  <span className="mt-0.5 font-sans text-[8px]">+6</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="relative z-10 rounded-xl border border-[#f2d6e4] bg-white/90 px-4 py-2.5 text-center shadow-[0_4px_14px_rgba(110,64,104,0.07)] sm:px-5 sm:py-3">
        <p className="font-serif text-[16px] font-bold leading-[1.18] text-[#3a2637] sm:text-[18px]">
          {dedication.finalMessage}
        </p>
      </div>
    </div>
  );
}

/* ---------- Final Spread Right: Single Ruled Letter Page ---------- */
export function LetterPageFace({
  dedication,
  value,
  onChange,
  onSave,
  savedNotice,
  onReplay,
}: {
  dedication: BookDedication;
  value: string;
  onChange: (text: string) => void;
  onSave: () => void;
  savedNotice: boolean;
  onReplay: () => void;
}) {
  return (
    <div className="scrapbook-paper-plain relative flex h-full w-full flex-col p-5 text-[#3a2637] sm:p-7">
      <div aria-hidden="true" className="gutter-right pointer-events-none absolute inset-0" />

      <div
        aria-hidden="true"
        className="washi-pink pointer-events-none absolute top-3 right-6 h-4 w-14 rotate-2 rounded-[2px]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 pb-2">
        <h2 className="font-serif text-[26px] font-bold leading-none text-[#3a2637] sm:text-[32px]">
          Dear {dedication.herName},
        </h2>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSave();
            }}
            className="cursor-pointer rounded-full border border-[#e7c7d9] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#5a3556] transition-colors hover:bg-[#fceaf2] focus-visible:outline-none"
          >
            {savedNotice ? 'Saved' : 'Save note'}
          </button>
          <MiniHeart className="h-4 w-4 text-[#e06d9d]" />
        </div>
      </div>

      <div className="relative z-10 mt-1 flex-1 min-h-0">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your letter here..."
          aria-label="Personal letter"
          className="letter-lines h-full w-full resize-none border-0 bg-transparent px-1 pt-0 font-serif text-[21px] font-medium text-[#3f273c] placeholder:text-[#b79bb4] focus:outline-none sm:text-[23px]"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#f2dce7] pt-2.5">
        <p className="truncate font-serif text-[21px] font-bold text-[#c85a8a] sm:text-[24px]">
          With love, {dedication.yourName}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplay();
          }}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#684a63] transition-colors hover:bg-[#fae8f1] hover:text-[#3a2637] focus-visible:outline-none"
        >
          <RotateCcw className="h-3 w-3" />
          Read again
        </button>
      </div>
    </div>
  );
}

/* ---------- Back Hardcover ---------- */
export function BackCoverFace({
  dedication,
  onReplay,
}: {
  dedication: BookDedication;
  onReplay: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onReplay();
        }
      }}
      aria-label="Close and read again from cover"
      className="scrapbook-cover-back group relative flex h-full w-full cursor-pointer flex-col items-center justify-between rounded-l-[12px] rounded-r-[3px] p-6 text-center shadow-[inset_-10px_0_18px_rgba(120,70,115,0.22),inset_2px_0_4px_rgba(255,255,255,0.5)] sm:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-8 bottom-4 left-4 rounded-[10px] border-2 border-dashed border-white/75 sm:top-6 sm:right-10 sm:bottom-6 sm:left-6"
      />

      <MiniSparkle className="relative z-10 h-5 w-5 text-white" />

      <div className="relative z-10 pr-4">
        <div className="mb-3 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-white bg-[#fde6ef] shadow-md">
            <MiniHeart className="h-7 w-7 text-[#e06d9d]" />
          </div>
        </div>
        <p className="font-serif text-3xl font-bold text-[#3a2637]">
          {dedication.bookTitle}
        </p>
        <p className="mt-1 font-serif text-xl font-medium text-[#684a63]">
          for {dedication.herName} · from {dedication.yourName}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onReplay();
        }}
        className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 pr-4 text-xs font-semibold text-[#5a3556] shadow-sm transition-colors group-hover:bg-white"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Read again
      </button>
    </div>
  );
}
