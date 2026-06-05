import { Dispatch } from 'react';

export type StickerType = 'stars' | 'stamp' | 'psiloveu' | 'ribbon';
export type StickerPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface Sticker {
  type: StickerType;
  position: StickerPosition;
}

export interface CoverImage {
  file: File | null;
  preview: string | null;
}

export interface VinylState {
  step: 1 | 2 | 3 | 4 | 5;
  userName: string;
  playlistName: string;
  coverImage: CoverImage;
  stickers: Sticker[];
  shareCode?: string;
  generatedImageUrl?: string;
}

export type VinylAction =
  | { type: 'SET_USER_NAME'; payload: string }
  | { type: 'SET_PLAYLIST_NAME'; payload: string }
  | { type: 'SET_COVER_IMAGE'; payload: CoverImage }
  | { type: 'ADD_STICKER'; payload: Sticker }
  | { type: 'REMOVE_STICKER'; payload: StickerPosition }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SET_SHARE_CODE'; payload: string }
  | { type: 'SET_GENERATED_IMAGE_URL'; payload: string }
  | { type: 'RESET_STATE' };

export interface VinylContextType {
  state: VinylState;
  dispatch: Dispatch<VinylAction>;
}

// Made with Bob
