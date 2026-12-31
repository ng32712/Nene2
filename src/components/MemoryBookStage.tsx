import React, { useEffect, useRef, useState } from 'react';
import { BookDedication, MemoryEntry } from '../types/memoryBook';
import {
  BackCoverFace,
  CollageLeftPageFace,
  ContentsPageFace,
  FrontCoverFace,
  InsideFrontCoverFace,
  LetterPageFace,
  MemoryPhotoPageFace,
  MemoryStoryPageFace,
} from './BookSpreadPages';

interface MemoryBookStageProps {
  dedication: BookDedication;
  memories: MemoryEntry[];
  currentSpread: number;
  totalLeaves: number;
  onChangeSpread: (spread: number, isCover?: boolean) => void;
  onEditMemory: (memory: MemoryEntry) => void;
  onUploadPhoto: (memory: MemoryEntry) => void;
  onEditNames: () => void;
  onUpdateLetter: (value: string) => void;
  onSaveLetter: () => void;
  letterSaved: boolean;
  onReplay: () => void;
}

interface DragState {
  leafIndex: number;
  startX: number;
  bookWidth: number;
  startProgress: number;
  progress: number;
  hasMoved: boolean;
}

export function MemoryBookStage({
  dedication,
  memories,
  currentSpread,
  totalLeaves,
  onChangeSpread,
  onEditMemory,
  onUploadPhoto,
  onEditNames,
  onUpdateLetter,
  onSaveLetter,
  letterSaved,
  onReplay,
}: MemoryBookStageProps) {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const [elevatedLeaves, setElevatedLeaves] = useState<Record<number, number>>({});
  const prevSpreadRef = useRef(currentSpread);
  const elevationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prev = prevSpreadRef.current;
    if (prev !== currentSpread) {
      const nextMap: Record<number, number> = {};
      const start = Math.min(prev, currentSpread);
      const end = Math.max(prev, currentSpread);
      const isForward = currentSpread > prev;
      for (let i = start; i < end; i++) {
        const rank = isForward ? end - i : i - start + 1;
        nextMap[i] = totalLeaves + 20 + rank;
      }
      setElevatedLeaves(nextMap);

      if (elevationTimerRef.current) {
        window.clearTimeout(elevationTimerRef.current);
      }
      elevationTimerRef.current = window.setTimeout(() => {
        setElevatedLeaves({});
      }, 980);

      prevSpreadRef.current = currentSpread;
    }
  }, [currentSpread, totalLeaves]);

  useEffect(() => {
    return () => {
      if (elevationTimerRef.current) {
        window.clearTimeout(elevationTimerRef.current);
      }
    };
  }, []);

  let bookShiftX = '0%';
  let bookTiltX = 5;
  if (currentSpread === 0) {
    bookShiftX = '-25%';
    bookTiltX = 8;
  } else if (currentSpread === totalLeaves) {
    bookShiftX = '25%';
    bookTiltX = 8;
  }

  const leftStackRatio = Math.max(0, Math.min(1, (currentSpread - 1) / Math.max(1, totalLeaves - 2)));
  const rightStackRatio = Math.max(0, Math.min(1, (totalLeaves - 1 - currentSpread) / Math.max(1, totalLeaves - 2)));
  const leftStackWidth = currentSpread > 1 ? Math.round(4 + leftStackRatio * 11) : 0;
  const rightStackWidth = currentSpread < totalLeaves - 1 ? Math.round(4 + rightStackRatio * 11) : 0;

  const filledCount = memories.filter((m) => Boolean(m.imageUrl)).length;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('a') ||
      target.closest('input') ||
      target.closest('textarea')
    ) {
      return;
    }
    const bookEl = bookRef.current;
    if (!bookEl) return;
    const rect = bookEl.getBoundingClientRect();
    const relX = e.clientX - rect.left;

    if (currentSpread === 0) {
      if (relX < rect.width * 0.45) return;
      bookEl.setPointerCapture(e.pointerId);
      setDrag({
        leafIndex: 0,
        startX: e.clientX,
        bookWidth: rect.width,
        startProgress: 0,
        progress: 0,
        hasMoved: false,
      });
      return;
    }

    if (currentSpread === totalLeaves) {
      if (relX > rect.width * 0.55) return;
      bookEl.setPointerCapture(e.pointerId);
      setDrag({
        leafIndex: totalLeaves - 1,
        startX: e.clientX,
        bookWidth: rect.width,
        startProgress: 1,
        progress: 1,
        hasMoved: false,
      });
      return;
    }

    const isRightHalf = relX >= rect.width * 0.5;
    if (isRightHalf && currentSpread < totalLeaves) {
      bookEl.setPointerCapture(e.pointerId);
      setDrag({
        leafIndex: currentSpread,
        startX: e.clientX,
        bookWidth: rect.width,
        startProgress: 0,
        progress: 0,
        hasMoved: false,
      });
    } else if (!isRightHalf && currentSpread > 0) {
      bookEl.setPointerCapture(e.pointerId);
      setDrag({
        leafIndex: currentSpread - 1,
        startX: e.clientX,
        bookWidth: rect.width,
        startProgress: 1,
        progress: 1,
        hasMoved: false,
      });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const bookEl = bookRef.current;
    if (bookEl && !drag) {
      const rect = bookEl.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX > 0.72 && currentSpread < totalLeaves) {
        setHoverSide('right');
      } else if (relX < 0.28 && currentSpread > 0) {
        setHoverSide('left');
      } else {
        setHoverSide(null);
      }
      return;
    }

    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const travelDistance = Math.max(220, drag.bookWidth * 0.52);
    const deltaProgress = -dx / travelDistance;
    const nextProgress = Math.max(0, Math.min(1, drag.startProgress + deltaProgress));
    setDrag({
      ...drag,
      progress: nextProgress,
      hasMoved: drag.hasMoved || Math.abs(dx) > 6,
    });
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const bookEl = bookRef.current;
    if (bookEl && bookEl.hasPointerCapture(e.pointerId)) {
      bookEl.releasePointerCapture(e.pointerId);
    }

    const { leafIndex, startProgress, progress, hasMoved } = drag;
    setDrag(null);

    if (!hasMoved) {
      if (startProgress === 0) {
        onChangeSpread(leafIndex + 1, leafIndex === 0 || leafIndex === totalLeaves - 1);
      } else {
        onChangeSpread(leafIndex, leafIndex === 0 || leafIndex === totalLeaves - 1);
      }
      return;
    }

    const threshold = startProgress === 0 ? 0.26 : 0.74;
    if (startProgress === 0) {
      if (progress >= threshold) {
        onChangeSpread(leafIndex + 1, leafIndex === 0 || leafIndex === totalLeaves - 1);
      }
    } else {
      if (progress <= threshold) {
        onChangeSpread(leafIndex, leafIndex === 0 || leafIndex === totalLeaves - 1);
      }
    }
  };

  const renderLeafFaces = (leafIndex: number) => {
    if (leafIndex === 0) {
      return {
        front: (
          <FrontCoverFace
            dedication={dedication}
            filledCount={filledCount}
            onOpen={() => onChangeSpread(1, true)}
          />
        ),
        back: (
          <InsideFrontCoverFace
            dedication={dedication}
            onEditNames={onEditNames}
          />
        ),
      };
    }

    if (leafIndex === totalLeaves - 1) {
      return {
        front: (
          <LetterPageFace
            dedication={dedication}
            value={dedication.letterPageOne}
            onChange={onUpdateLetter}
            onSave={onSaveLetter}
            savedNotice={letterSaved}
            onReplay={onReplay}
          />
        ),
        back: <BackCoverFace dedication={dedication} onReplay={onReplay} />,
      };
    }

    const frontNode =
      leafIndex === 1 ? (
        <ContentsPageFace
          memories={memories}
          onJumpToMemory={(memoryIndex) => onChangeSpread(memoryIndex + 2, false)}
        />
      ) : (
        <MemoryStoryPageFace
          memory={memories[leafIndex - 2]}
          index={leafIndex - 2}
          totalMemories={memories.length}
          onEdit={onEditMemory}
          onUploadPhoto={onUploadPhoto}
        />
      );

    const backNode =
      leafIndex === totalLeaves - 2 ? (
        <CollageLeftPageFace
          dedication={dedication}
          memories={memories}
          onJumpToMemory={(memoryIndex) => onChangeSpread(memoryIndex + 2, false)}
        />
      ) : (
        <MemoryPhotoPageFace
          memory={memories[leafIndex - 1]}
          onUploadPhoto={onUploadPhoto}
        />
      );

    return { front: frontNode, back: backNode };
  };

  return (
    <div className="book-viewport relative flex w-full flex-1 items-center justify-center px-3 py-3 sm:px-6 sm:py-5">
      <div
        ref={bookRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onPointerLeave={() => {
          if (!drag) setHoverSide(null);
        }}
        style={{
          transform: `translateX(${bookShiftX}) rotateX(${bookTiltX}deg)`,
        }}
        className="book-assembly relative aspect-[1.46/1] w-full max-w-[980px] select-none touch-pan-y"
      >
        {/* Soft plum-tinted grounded desk shadow */}
        <div
          aria-hidden="true"
          style={{
            left: currentSpread === 0 ? '50%' : '0%',
            right: currentSpread === totalLeaves ? '50%' : '0%',
          }}
          className="pointer-events-none absolute -bottom-5 top-8 -z-20 rounded-[16px] bg-[#6e456e]/28 blur-[28px] transition-all duration-700"
        />

        {/* Pastel hardcover backing board lip */}
        {currentSpread > 0 && currentSpread < totalLeaves && (
          <>
            <div
              aria-hidden="true"
              className="scrapbook-cover-back pointer-events-none absolute -inset-x-[10px] -inset-y-[8px] -z-10 rounded-[14px] shadow-[0_20px_48px_rgba(92,54,92,0.22)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[-8px] bottom-[-8px] left-1/2 -z-10 w-6 -translate-x-1/2 bg-gradient-to-r from-[#b98fb3]/35 via-[#f6e6f2]/80 to-[#b98fb3]/35"
            />
          </>
        )}

        {/* Satin pink ribbon bookmark */}
        {currentSpread < totalLeaves && (
          <div
            aria-hidden="true"
            style={{
              left: currentSpread === 0 ? '72%' : '50%',
              transform: 'translateX(-50%)',
            }}
            className="silk-ribbon pointer-events-none absolute -bottom-[26px] -z-0 h-[36px] w-[14px] transition-all duration-700 [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)] sm:-bottom-[32px] sm:h-[44px] sm:w-[16px]"
          />
        )}

        {/* Left stacked cream paper edge */}
        {leftStackWidth > 0 && (
          <div
            aria-hidden="true"
            style={{
              width: `${leftStackWidth}px`,
              transform: 'translateX(-100%)',
            }}
            className="paper-stack-left pointer-events-none absolute top-[2px] bottom-[2px] left-0 z-[1] rounded-l-[3px] shadow-[inset_2px_0_4px_rgba(120,70,115,0.12)] transition-all duration-500"
          />
        )}

        {/* Right stacked cream paper edge (open spreads) */}
        {currentSpread > 0 && rightStackWidth > 0 && (
          <div
            aria-hidden="true"
            style={{
              width: `${rightStackWidth}px`,
              transform: 'translateX(100%)',
            }}
            className="paper-stack-right pointer-events-none absolute top-[2px] right-0 bottom-[2px] z-[1] rounded-r-[3px] shadow-[inset_-2px_0_4px_rgba(120,70,115,0.12)] transition-all duration-500"
          />
        )}

        {/* Closed-front-cover right-edge paper thickness strip */}
        {currentSpread === 0 && (
          <div
            aria-hidden="true"
            className="paper-stack-right pointer-events-none absolute top-[4px] -right-[11px] bottom-[4px] z-[2] w-[11px] rounded-r-[3px] shadow-[inset_-1px_0_3px_rgba(120,70,115,0.16),6px_12px_22px_rgba(92,50,86,0.18)]"
          />
        )}

        {/* Physical Double-Sided Leaves */}
        {Array.from({ length: totalLeaves }).map((_, leafIndex) => {
          const isFlipped = leafIndex < currentSpread;
          const isDraggingThis = drag?.leafIndex === leafIndex;

          let angle = isFlipped ? -180 : 0;
          if (isDraggingThis && drag) {
            angle = -drag.progress * 180;
          } else if (!drag && currentSpread > 0 && currentSpread < totalLeaves) {
            if (hoverSide === 'right' && leafIndex === currentSpread) {
              angle = -7.5;
            } else if (hoverSide === 'left' && leafIndex === currentSpread - 1) {
              angle = -172.5;
            }
          } else if (!drag && currentSpread === 0 && hoverSide === 'right' && leafIndex === 0) {
            angle = -5;
          }

          let zIndex = isFlipped ? leafIndex + 1 : totalLeaves - leafIndex;
          if (isDraggingThis) {
            zIndex = totalLeaves + 40;
          } else if (elevatedLeaves[leafIndex] !== undefined) {
            zIndex = elevatedLeaves[leafIndex];
          }

          const turnRad = (Math.abs(angle) / 180) * Math.PI;
          const sheenIntensity = Math.sin(turnRad);
          const { front, back } = renderLeafFaces(leafIndex);

          return (
            <div
              key={leafIndex}
              style={{
                transform: `rotateY(${angle}deg)`,
                zIndex,
              }}
              className={`book-leaf ${isDraggingThis ? '' : 'book-leaf-animated'}`}
            >
              {/* Front Face */}
              <div
                className={`book-face ${
                  leafIndex === 0
                    ? 'rounded-r-[12px] rounded-l-[3px]'
                    : 'rounded-r-[6px]'
                } shadow-[0_6px_18px_rgba(92,54,92,0.14)]`}
              >
                {front}
                <div
                  aria-hidden="true"
                  style={{
                    opacity:
                      isDraggingThis || elevatedLeaves[leafIndex] !== undefined
                        ? sheenIntensity * 0.34
                        : 0,
                    background:
                      'linear-gradient(to left, rgba(255,252,248,0.45) 0%, rgba(128,82,126,0.22) 100%)',
                  }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                />
              </div>

              {/* Back Face */}
              <div
                className={`book-face book-face-back ${
                  leafIndex === totalLeaves - 1
                    ? 'rounded-l-[12px] rounded-r-[3px]'
                    : 'rounded-l-[6px]'
                } shadow-[0_6px_18px_rgba(92,54,92,0.14)]`}
              >
                {back}
                <div
                  aria-hidden="true"
                  style={{
                    opacity:
                      isDraggingThis || elevatedLeaves[leafIndex] !== undefined
                        ? sheenIntensity * 0.34
                        : 0,
                    background:
                      'linear-gradient(to right, rgba(255,252,248,0.42) 0%, rgba(128,82,126,0.22) 100%)',
                  }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
