export type StickerKind =
  | 'sparkles'
  | 'hearts'
  | 'silly'
  | 'mustache'
  | 'glasses'
  | 'camera';

export type PhotoAspect = 'landscape' | 'portrait';

export type TapeStyle = 'pink' | 'lilac' | 'cream';

export interface MemoryEntry {
  id: string;
  slotLabel: string;
  caption: string;
  note?: string;
  imageUrl: string;
  aspect: PhotoAspect;
  fit?: 'cover' | 'contain';
  tiltDeg?: number;
  tape?: TapeStyle;
  sticker: StickerKind;
  stickerTag: string;
  isPlaceholder?: boolean;
}

export interface BookDedication {
  bookTitle: string;
  herName: string;
  yourName: string;
  finalMessage: string;
  letterPageOne: string;
  letterPageTwo?: string;
}

export interface ScrapbookData {
  dedication: BookDedication;
  memories: MemoryEntry[];
}
