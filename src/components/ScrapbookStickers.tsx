import { StickerKind } from '../types/memoryBook';

export function MiniHeart({ className = 'h-4 w-4 text-[#e06d9d]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 20.6c-.4 0-.8-.1-1.1-.4C6 16.1 3 13 3 9.2 3 6.3 5.2 4 8 4c1.6 0 3.1.8 4 2 .9-1.2 2.4-2 4-2 2.8 0 5 2.3 5 5.2 0 3.8-3 6.9-7.9 11-.3.3-.7.4-1.1.4z" />
    </svg>
  );
}

export function MiniSparkle({ className = 'h-4 w-4 text-[#9b77c8]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l2.1 6.7L21 11l-6.9 2.3L12 20l-2.1-6.7L3 11l6.9-2.3L12 2z" />
    </svg>
  );
}

export function ScrapbookSticker({
  kind,
  className = '',
}: {
  kind: StickerKind;
  className?: string;
}) {
  if (kind === 'mustache') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full border-[3px] border-white bg-[#fce7f0] px-3.5 py-2 shadow-[0_6px_14px_rgba(92,50,82,0.16)] ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 26" className="h-6 w-14 text-[#3a2637]" fill="currentColor">
          <path d="M32 10.5c-4-5-11-7-16.5-3.5-4.3 2.7-6 7.8-10.5 8.5-2.1.3-3.5-.7-4-2-.4 3.5 1.8 7.5 6.4 8.5 7 1.5 14.2-2.2 19.8-6.4 1.6-1.2 3.3-2 4.8-2s3.2.8 4.8 2c5.6 4.2 12.8 7.9 19.8 6.4 4.6-1 6.8-5 6.4-8.5-.5 1.3-1.9 2.3-4 2-4.5-.7-6.2-5.8-10.5-8.5C43 3.5 36 5.5 32 10.5z" />
        </svg>
      </div>
    );
  }

  if (kind === 'glasses') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full border-[3px] border-white bg-[#efe5fa] px-3 py-2 shadow-[0_6px_14px_rgba(92,50,82,0.16)] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 28"
          className="h-6 w-14 text-[#4a3052]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="6" width="22" height="16" rx="6" fill="#fff9f2" />
          <rect x="38" y="6" width="22" height="16" rx="6" fill="#fff9f2" />
          <path d="M26 12c2.2-2.2 9.8-2.2 12 0" />
          <path d="M11 11l3 3M45 11l3 3" strokeWidth="2" stroke="#e06d9d" />
        </svg>
      </div>
    );
  }

  if (kind === 'silly') {
    return (
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-[#fff0dc] shadow-[0_6px_14px_rgba(112,68,82,0.16)] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          className="h-8 w-8 text-[#52304b]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          <circle cx="13" cy="14" r="2.2" fill="currentColor" stroke="none" />
          <path d="M23 14c1.6-2 4.4-2 6 0" />
          <path d="M11 22c3 5 15 5 18 0" />
          <path
            d="M17.5 25.5c0 4 5.5 4.8 6.5 1.2l.4-2.1"
            fill="#f28cb1"
            stroke="#52304b"
            strokeWidth="1.9"
          />
        </svg>
      </div>
    );
  }

  if (kind === 'hearts') {
    return (
      <div
        className={`inline-flex items-center gap-1 rounded-full border-[3px] border-white bg-[#fde6ef] px-3 py-2 shadow-[0_6px_14px_rgba(112,52,82,0.16)] ${className}`}
        aria-hidden="true"
      >
        <MiniHeart className="h-4.5 w-4.5 -rotate-12 text-[#e06d9d]" />
        <MiniHeart className="h-6 w-6 translate-y-[-2px] text-[#c786df]" />
        <MiniHeart className="h-3.5 w-3.5 rotate-12 text-[#f08fb3]" />
      </div>
    );
  }

  if (kind === 'camera') {
    return (
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-white bg-[#efe5fa] text-[#7c56b0] shadow-[0_6px_14px_rgba(88,58,128,0.16)] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 24"
          className="h-6 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 8h4l2-3h8l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" />
          <circle cx="14" cy="14" r="4" fill="#f7c8dc" stroke="currentColor" />
        </svg>
      </div>
    );
  }

  // Default: sparkles
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border-[3px] border-white bg-[#f5e7fb] px-3 py-2 shadow-[0_6px_14px_rgba(92,50,100,0.16)] ${className}`}
      aria-hidden="true"
    >
      <MiniSparkle className="h-5 w-5 text-[#e06d9d]" />
      <MiniSparkle className="h-6 w-6 -translate-y-1 text-[#9b77c8]" />
      <MiniSparkle className="h-3.5 w-3.5 text-[#f0a4be]" />
    </div>
  );
}
