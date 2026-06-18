import { Image } from 'expo-image';
import type { CampaignOverlay } from '../types';

// Prefetch overlay media when campaign switches — keeps Lottie/WebP snappy
export async function prefetchOverlay(overlay?: CampaignOverlay): Promise<void> {
  if (!overlay) return;

  if (overlay.format === 'webp' || overlay.format === 'lottie') {
    try {
      await Image.prefetch(overlay.animation_url);
    } catch {
      // Non-fatal — overlay still attempts render from network
    }
  }
}
