import { useState } from 'react';
import { Camera } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  captionTitle: string;
  fit?: 'cover' | 'contain';
  className?: string;
}

export function PhotoFrame({
  src,
  alt,
  captionTitle,
  fit = 'cover',
  className = '',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#fceef4] via-[#f6eefb] to-[#fff8f0] text-[#9b77c8] ${className}`}
      >
        <Camera className="mb-2 h-7 w-7 opacity-75" strokeWidth={1.6} />
        <p className="max-w-[82%] text-center font-serif text-base leading-tight text-[#684a63]">
          {captionTitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        fit === 'contain' ? 'bg-[#fcf8fa]' : 'bg-[#f6edf2]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        draggable={false}
        className={`h-full w-full select-none ${
          fit === 'contain' ? 'object-contain object-center' : 'object-cover object-center'
        }`}
      />
    </div>
  );
}
