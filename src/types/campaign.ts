import type { ThemeMatrix } from './theme';
import type { HomepageBlock } from './blocks';

export type CampaignId = 'back_to_school' | 'summer_playhouse' | 'mystery_carnival';

export interface CampaignOverlay {
  type: 'FULL_SCREEN_OVERLAY';
  animation_url: string;
  format: 'lottie' | 'webp' | 'tint';
  /** top = strip at feed top; bottom = strip at feed bottom; full = entire feed area */
  placement?: 'top' | 'bottom' | 'full';
  opacity?: number;
}

export interface CampaignProfile {
  id: CampaignId;
  name: string;
  theme: ThemeMatrix;
  overlay?: CampaignOverlay;
  /** Blocks inserted at the top of the feed when this campaign is active */
  extraBlocks?: HomepageBlock[];
  assets: {
    heroAccent?: string;
    confetti?: boolean;
  };
}
