import { useCallback, useEffect, useRef, useState } from 'react';
import { BookControls } from './components/BookControls';
import { ChaptersDrawer } from './components/ChaptersDrawer';
import { MemoryBookStage } from './components/MemoryBookStage';
import { MemoryEditorModal } from './components/MemoryEditorModal';
import { DEFAULT_BOOK_DATA } from './data/defaultMemories';
import {
  BookDedication,
  MemoryEntry,
  PhotoAspect,
  ScrapbookData,
} from './types/memoryBook';
import { playPaperFlipSound } from './utils/paperAudio';

const STORAGE_KEY = 'bestie_photo_collection_v2';
const AUTO_PLAY_INTERVAL_MS = 3600;

function loadBookData(): ScrapbookData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BOOK_DATA;
    const parsed = JSON.parse(raw) as ScrapbookData;
    if (
      parsed &&
      parsed.dedication &&
      Array.isArray(parsed.memories) &&
      parsed.memories.length > 0
    ) {
      const pageOne = (parsed.dedication.letterPageOne ?? '').trim();
      const pageTwo = (parsed.dedication.letterPageTwo ?? '').trim();
      const mergedLetter =
        pageOne && pageTwo ? `${pageOne}\n\n${pageTwo}` : pageOne || pageTwo;
      return {
        ...parsed,
        dedication: {
          ...parsed.dedication,
          letterPageOne: mergedLetter,
        },
      };
    }
  } catch {
    // Fall back to default scrapbook
  }
  return DEFAULT_BOOK_DATA;
}

/** Quick client-side image loader for instant direct photo upload into slot 6 */
function readAndResizeFile(file: File): Promise<{ dataUrl: string; aspect: PhotoAspect }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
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

export default function App() {
  const [bookData, setBookData] = useState<ScrapbookData>(() => loadBookData());
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayCycleKey, setAutoPlayCycleKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [letterSaved, setLetterSaved] = useState(false);
  const [editorState, setEditorState] = useState<{
    mode: 'edit' | 'names';
    memory?: MemoryEntry | null;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetIdRef = useRef<string | null>(null);
  const riffleTimersRef = useRef<number[]>([]);
  const savedTimerRef = useRef<number | null>(null);

  const totalLeaves = bookData.memories.length + 3;
  const totalSpreads = totalLeaves + 1;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookData));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [bookData]);

  const clearRiffleTimers = useCallback(() => {
    riffleTimersRef.current.forEach((id) => window.clearTimeout(id));
    riffleTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearRiffleTimers();
      if (savedTimerRef.current) {
        window.clearTimeout(savedTimerRef.current);
      }
    };
  }, [clearRiffleTimers]);

  const goToSpread = useCallback(
    (target: number, isCover = false, keepPlaying = false) => {
      const clamped = Math.max(0, Math.min(totalLeaves, target));
      if (!keepPlaying) {
        setIsAutoPlaying(false);
      }
      clearRiffleTimers();

      if (clamped === currentSpread) return;

      const distance = Math.abs(clamped - currentSpread);
      if (distance === 1) {
        if (soundEnabled) {
          playPaperFlipSound(
            isCover || clamped === 0 || currentSpread === 0 || clamped === totalLeaves
              ? 'cover'
              : 'page'
          );
        }
        setCurrentSpread(clamped);
        return;
      }

      const direction = clamped > currentSpread ? 1 : -1;
      const stepDelay = Math.min(130, Math.max(70, Math.round(520 / distance)));
      for (let step = 1; step <= distance; step++) {
        const nextVal = currentSpread + direction * step;
        const timerId = window.setTimeout(() => {
          if (soundEnabled && step % 2 === 1) {
            playPaperFlipSound(
              step === distance && (nextVal === 0 || nextVal === totalLeaves)
                ? 'cover'
                : 'page'
            );
          }
          setCurrentSpread(nextVal);
        }, (step - 1) * stepDelay);
        riffleTimersRef.current.push(timerId);
      }
    },
    [clearRiffleTimers, currentSpread, soundEnabled, totalLeaves]
  );

  // Auto-play story mode
  useEffect(() => {
    if (!isAutoPlaying || editorState || drawerOpen) return;

    const timer = window.setTimeout(() => {
      if (currentSpread >= totalLeaves) {
        setIsAutoPlaying(false);
        return;
      }
      const next = currentSpread + 1;
      if (soundEnabled) {
        playPaperFlipSound(
          currentSpread === 0 || next === totalLeaves ? 'cover' : 'page'
        );
      }
      setCurrentSpread(next);
      setAutoPlayCycleKey((k) => k + 1);
    }, currentSpread === 0 ? 1500 : AUTO_PLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [currentSpread, drawerOpen, editorState, isAutoPlaying, soundEnabled, totalLeaves]);

  const handleToggleAutoPlay = useCallback(() => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    if (currentSpread >= totalLeaves) {
      goToSpread(0, true, true);
      window.setTimeout(() => {
        setIsAutoPlaying(true);
        setAutoPlayCycleKey((k) => k + 1);
      }, 650);
      return;
    }
    setIsAutoPlaying(true);
    setAutoPlayCycleKey((k) => k + 1);
  }, [currentSpread, goToSpread, isAutoPlaying, totalLeaves]);

  const handleReplay = useCallback(() => {
    goToSpread(0, true, false);
  }, [goToSpread]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (editorState || drawerOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSpread(currentSpread + 1, currentSpread === 0);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSpread(currentSpread - 1, currentSpread === 1 || currentSpread === totalLeaves);
      } else if (e.key === ' ') {
        e.preventDefault();
        if (currentSpread === 0) {
          goToSpread(1, true);
        } else {
          handleToggleAutoPlay();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentSpread, drawerOpen, editorState, goToSpread, handleToggleAutoPlay, totalLeaves]);

  // Direct instant photo upload trigger (used for empty 6th slot!)
  const handleTriggerUpload = (memory: MemoryEntry) => {
    uploadTargetIdRef.current = memory.id;
    fileInputRef.current?.click();
  };

  const handleDirectFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = uploadTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId) return;

    try {
      const result = await readAndResizeFile(file);
      const targetIdx = bookData.memories.findIndex((m) => m.id === targetId);
      setBookData((prev) => ({
        ...prev,
        memories: prev.memories.map((m) =>
          m.id === targetId
            ? {
                ...m,
                imageUrl: result.dataUrl,
                aspect: result.aspect,
                fit: result.aspect === 'portrait' ? 'contain' : 'cover',
                isPlaceholder: false,
              }
            : m
        ),
      }));
      if (targetIdx >= 0) {
        goToSpread(targetIdx + 2, false);
      }
    } catch {
      // Ignore invalid files quietly
    }
  };

  const handleSaveMemory = (entry: MemoryEntry) => {
    setBookData((prev) => ({
      ...prev,
      memories: prev.memories.map((m) => (m.id === entry.id ? entry : m)),
    }));
  };

  const handleRemovePhoto = (id: string) => {
    setBookData((prev) => ({
      ...prev,
      memories: prev.memories.map((m) =>
        m.id === id ? { ...m, imageUrl: '', isPlaceholder: true } : m
      ),
    }));
  };

  const handleSaveDedication = (dedication: BookDedication) => {
    setBookData((prev) => ({ ...prev, dedication }));
  };

  const handleUpdateLetter = (value: string) => {
    setBookData((prev) => ({
      ...prev,
      dedication: {
        ...prev.dedication,
        letterPageOne: value,
        letterPageTwo: undefined,
      },
    }));
  };

  const handleSaveLetter = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookData));
    } catch {
      // Ignore quota errors gracefully
    }
    setLetterSaved(true);
    if (savedTimerRef.current) {
      window.clearTimeout(savedTimerRef.current);
    }
    savedTimerRef.current = window.setTimeout(() => {
      setLetterSaved(false);
    }, 1800);
  };

  const handleResetBook = () => {
    setBookData(DEFAULT_BOOK_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    goToSpread(0, true);
  };

  let spreadLabel = `${bookData.dedication.bookTitle} · Cover`;
  if (currentSpread === 1) {
    spreadLabel = 'Dedication & Bestie Index';
  } else if (currentSpread >= 2 && currentSpread <= bookData.memories.length + 1) {
    const activeMemory = bookData.memories[currentSpread - 2];
    if (activeMemory) {
      spreadLabel = `${activeMemory.slotLabel} · ${activeMemory.caption}`;
    }
  } else if (currentSpread === bookData.memories.length + 2) {
    spreadLabel = `Collage & Letter for ${bookData.dedication.herName}`;
  } else if (currentSpread === totalLeaves) {
    spreadLabel = `${bookData.dedication.bookTitle} · Back Cover`;
  }

  return (
    <div className="scrapbook-stage flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      {/* Hidden shared photo picker for instant upload into slot 6 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleDirectFileSelected}
        className="sr-only"
      />

      {/* Clean 3-Zone Top Bar Contract */}
      <header className="relative z-20 flex w-full items-center justify-between gap-8 px-6 py-4 sm:px-10">
        <button
          type="button"
          onClick={handleReplay}
          className="cursor-pointer whitespace-nowrap shrink-0 font-serif text-2xl font-bold text-[#3a2637] transition-colors hover:text-[#d05288] focus-visible:outline-none"
        >
          {bookData.dedication.bookTitle}
        </button>

        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#684a63]">
          <button
            type="button"
            onClick={() => goToSpread(currentSpread === 0 ? 1 : currentSpread, true)}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#3a2637] hover:underline underline-offset-4"
          >
            Read
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#3a2637] hover:underline underline-offset-4"
          >
            Pages
          </button>
          <button
            type="button"
            onClick={() => setEditorState({ mode: 'names' })}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#3a2637] hover:underline underline-offset-4"
          >
            Personalize
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#3a2637] hover:underline underline-offset-4"
          >
            Replay
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleToggleAutoPlay}
            className="cursor-pointer whitespace-nowrap shrink-0 rounded-full bg-[#e06d9d] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#cf5b8b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e06d9d]/50"
          >
            {isAutoPlaying ? 'Pause' : currentSpread >= totalLeaves ? 'Replay' : 'Auto-Play'}
          </button>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center">
        <MemoryBookStage
          dedication={bookData.dedication}
          memories={bookData.memories}
          currentSpread={currentSpread}
          totalLeaves={totalLeaves}
          onChangeSpread={(next, isCover) => goToSpread(next, isCover)}
          onEditMemory={(memory) => setEditorState({ mode: 'edit', memory })}
          onUploadPhoto={handleTriggerUpload}
          onEditNames={() => setEditorState({ mode: 'names' })}
          onUpdateLetter={handleUpdateLetter}
          onSaveLetter={handleSaveLetter}
          letterSaved={letterSaved}
          onReplay={handleReplay}
        />

        <BookControls
          currentSpread={currentSpread}
          totalSpreads={totalSpreads}
          spreadLabel={spreadLabel}
          isAutoPlaying={isAutoPlaying}
          autoPlayCycleKey={autoPlayCycleKey}
          autoPlayDurationMs={currentSpread === 0 ? 1500 : AUTO_PLAY_INTERVAL_MS}
          soundEnabled={soundEnabled}
          onPrev={() =>
            goToSpread(
              currentSpread - 1,
              currentSpread === 1 || currentSpread === totalLeaves
            )
          }
          onNext={() => goToSpread(currentSpread + 1, currentSpread === 0)}
          onJump={(target) =>
            goToSpread(target, target === 0 || target === totalLeaves)
          }
          onToggleAutoPlay={handleToggleAutoPlay}
          onToggleSound={() => setSoundEnabled((v) => !v)}
        />
      </main>

      <ChaptersDrawer
        isOpen={drawerOpen}
        memories={bookData.memories}
        currentSpread={currentSpread}
        onClose={() => setDrawerOpen(false)}
        onJumpToSpread={(target) =>
          goToSpread(target, target === 0 || target === totalLeaves)
        }
        onResetBook={handleResetBook}
      />

      {editorState && (
        <MemoryEditorModal
          mode={editorState.mode}
          memory={editorState.memory}
          dedication={bookData.dedication}
          onClose={() => setEditorState(null)}
          onSaveMemory={handleSaveMemory}
          onRemovePhoto={handleRemovePhoto}
          onSaveDedication={handleSaveDedication}
        />
      )}
    </div>
  );
}
