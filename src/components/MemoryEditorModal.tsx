import React, { useEffect, useState } from 'react';
import { Trash2, Upload, X } from 'lucide-react';
import {
  BookDedication,
  MemoryEntry,
  PhotoAspect,
  StickerKind,
} from '../types/memoryBook';

interface MemoryEditorModalProps {
  mode: 'edit' | 'names';
  memory?: MemoryEntry | null;
  dedication: BookDedication;
  onClose: () => void;
  onSaveMemory: (memory: MemoryEntry) => void;
  onRemovePhoto?: (id: string) => void;
  onSaveDedication: (dedication: BookDedication) => void;
}

const STICKER_OPTIONS: { value: StickerKind; label: string }[] = [
  { value: 'sparkles', label: 'Sparkles' },
  { value: 'hearts', label: 'Hearts' },
  { value: 'silly', label: 'Silly' },
  { value: 'mustache', label: 'Mustache' },
  { value: 'glasses', label: 'Glasses' },
  { value: 'camera', label: 'Camera' },
];

/** Read, auto-orient if needed, and downscale uploaded image safely for localStorage */
function readAndResizeImage(file: File): Promise<{ dataUrl: string; aspect: PhotoAspect }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        const aspect: PhotoAspect = height > width * 1.05 ? 'portrait' : 'landscape';
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: reader.result as string, aspect });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve({ dataUrl: canvas.toDataURL('image/jpeg', 0.85), aspect });
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function MemoryEditorModal({
  mode,
  memory,
  dedication,
  onClose,
  onSaveMemory,
  onRemovePhoto,
  onSaveDedication,
}: MemoryEditorModalProps) {
  const [caption, setCaption] = useState(memory?.caption ?? '');
  const [stickerTag, setStickerTag] = useState(memory?.stickerTag ?? '');
  const [note, setNote] = useState(memory?.note ?? '');
  const [imageUrl, setImageUrl] = useState(memory?.imageUrl ?? '');
  const [aspect, setAspect] = useState<PhotoAspect>(memory?.aspect ?? 'landscape');
  const [sticker, setSticker] = useState<StickerKind>(memory?.sticker ?? 'sparkles');
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Names / Dedication fields
  const [bookTitle, setBookTitle] = useState(dedication.bookTitle);
  const [herName, setHerName] = useState(dedication.herName);
  const [yourName, setYourName] = useState(dedication.yourName);
  const [finalMessage, setFinalMessage] = useState(dedication.finalMessage);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const result = await readAndResizeImage(file);
      setImageUrl(result.dataUrl);
      setAspect(result.aspect);
    } catch {
      setUploadError('Please choose a valid photo (JPG, PNG, or WebP).');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'names') {
      onSaveDedication({
        ...dedication,
        bookTitle: bookTitle.trim() || 'Bestie: The Photo Collection',
        herName: herName.trim() || '𝓝𝓮𝓷𝓮💫',
        yourName: yourName.trim() || '𝓻𝓮𝔁𝓫𝓾𝓻_𝓸𝓵🦇',
        finalMessage:
          finalMessage.trim() ||
          'Thanks for all the laughs, the memories, and for being you. I’m so lucky you’re my best friend. Love you, bestie!',
      });
      onClose();
      return;
    }

    if (!memory) return;
    onSaveMemory({
      ...memory,
      caption: caption.trim() || 'Another favorite memory.',
      stickerTag: stickerTag.trim() || memory.stickerTag,
      note: note.trim() || undefined,
      imageUrl: imageUrl.trim(),
      aspect,
      sticker,
      isPlaceholder: !imageUrl.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3a2237]/45 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-[480px] flex-col overflow-hidden rounded-2xl border-2 border-white bg-[#fff9f4] text-[#3a2637] shadow-[0_24px_60px_rgba(92,50,86,0.28)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#f0dce6] bg-[#fdf1f6] px-6 py-4">
          <h2 id="editor-modal-title" className="font-serif text-2xl font-bold leading-none">
            {mode === 'names' ? 'Personalize Your Book' : `Edit ${memory?.slotLabel ?? 'Photo'}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#684a63] transition-colors hover:bg-white hover:text-[#3a2637]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5 space-y-4">
          {mode === 'names' ? (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                  Cover Title
                </label>
                <input
                  type="text"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                    Her Name
                  </label>
                  <input
                    type="text"
                    value={herName}
                    onChange={(e) => setHerName(e.target.value)}
                    placeholder="[her name]"
                    className="w-full rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                    placeholder="[your name]"
                    className="w-full rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                  Final Page Message
                </label>
                <textarea
                  rows={4}
                  value={finalMessage}
                  onChange={(e) => setFinalMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm leading-relaxed text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                />
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#ebd4e2] bg-[#fdf1f6]">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[#8f6f8a]">
                      Open slot
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f7dce8] px-4 py-2 text-xs font-semibold text-[#5a3556] transition-colors hover:bg-[#f2cadc]">
                    <Upload className="h-3.5 w-3.5" />
                    {imageUrl ? 'Replace photo' : 'Upload photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  <p className="text-[11px] text-[#8f6f8a]">
                    Saved right in your browser so this page stays personalized.
                  </p>
                  {uploadError && (
                    <p className="text-[11px] text-[#c6466d]">{uploadError}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                  Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                    Sticker Doodle
                  </label>
                  <select
                    value={sticker}
                    onChange={(e) => setSticker(e.target.value as StickerKind)}
                    className="w-full rounded-xl border border-[#e6cedd] bg-white px-3 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                  >
                    {STICKER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                    Tiny Tagline
                  </label>
                  <input
                    type="text"
                    value={stickerTag}
                    onChange={(e) => setStickerTag(e.target.value)}
                    placeholder="sparkle mode"
                    className="w-full rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#684a63]">
                  Optional Extra Note
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add an inside joke whenever you're ready..."
                  className="w-full resize-none rounded-xl border border-[#e6cedd] bg-white px-3.5 py-2 text-sm text-[#3a2637] focus:border-[#e06d9d] focus:outline-none"
                />
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-[#f0dce6] pt-4">
            <div>
              {mode === 'edit' && memory?.imageUrl && onRemovePhoto && memory.id === 'bestie-photo-6' && (
                <button
                  type="button"
                  onClick={() => {
                    onRemovePhoto(memory.id);
                    onClose();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#8f6f8a] hover:text-[#c6466d]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear photo
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full px-4 py-2 text-xs font-medium text-[#684a63] hover:bg-[#f6e8f0]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#e06d9d] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#cf5b8b]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
