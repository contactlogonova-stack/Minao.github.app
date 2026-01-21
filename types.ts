export interface TokenPack {
  id: string;
  name: string;
  tokens: number;
  price: number;
  bonus?: string;
  bestValue?: boolean;
}

export interface GeneratedImage {
  id: string;
  url: string; // Data URL
  prompt: string;
  aspectRatio: string;
  timestamp: number;
}

export enum AspectRatio {
  YouTube = '16:9',
  Shorts = '9:16',
  Square = '1:1',
  Portrait = '3:4',
  Landscape = '4:3'
}

export enum ImageSize {
  Size1K = '1K',
  Size2K = '2K',
  Size4K = '4K',
}

export interface GenerationParams {
  prompt: string;
  aspectRatio: AspectRatio;
  imageSize: ImageSize;
  template?: string;
  textOverlay?: string;
  contrastLevel?: 'normal' | 'high' | 'ultra';
  assets?: string[];
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}
