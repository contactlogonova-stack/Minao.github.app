import { TokenPack, AspectRatio, ImageSize } from './types';

export const TOKEN_PACKS: TokenPack[] = [
  { id: 'discovery', name: 'Pack Découverte', tokens: 100, price: 10 },
  { id: 'creator', name: 'Pack Créateur', tokens: 215, price: 17, bonus: '+15 Images Bonus' },
  { id: 'pro', name: 'Pack Pro', tokens: 305, price: 30 },
  { id: 'expert', name: 'Pack Expert', tokens: 550, price: 50 },
  { id: 'studio', name: 'Pack Studio', tokens: 1200, price: 100 },
  { id: 'agency', name: 'Pack Agency', tokens: 2500, price: 200 },
  { id: 'ultimate', name: 'Pack Ultimate', tokens: 5000, price: 380, bestValue: true },
];

export const TEMPLATES = [
  { id: 'none', label: 'Aucun (Custom)' },
  { id: 'gaming', label: 'Gaming / Let\'s Play (Vibrant)' },
  { id: 'business', label: 'Business / Finance (Minimal)' },
  { id: 'lifestyle', label: 'Vlog / Lifestyle (Bright)' },
  { id: 'tech', label: 'Tech Review (Clean)' },
  { id: 'reaction', label: 'Reaction Face (High Emotion)' },
];

export const ASSETS = [
  { id: 'arrow_red', label: 'Flèche Rouge' },
  { id: 'emoji_3d', label: 'Emoji 3D Choc' },
  { id: 'neon_circle', label: 'Cercle Néon' },
  { id: 'fire', label: 'Feu / Explosion' },
  { id: 'money', label: 'Billets Volants' },
];

export const ASPECT_RATIOS = [
  { value: AspectRatio.YouTube, label: 'YouTube (16:9)', icon: 'video' },
  { value: AspectRatio.Shorts, label: 'Shorts/Reels (9:16)', icon: 'smartphone' },
  { value: AspectRatio.Square, label: 'Instagram (1:1)', icon: 'instagram' },
];

export const IMAGE_SIZES = [
  { value: ImageSize.Size1K, label: '1K (Standard)' },
  { value: ImageSize.Size2K, label: '2K (HD)' },
  { value: ImageSize.Size4K, label: '4K (Ultra HD)' },
];