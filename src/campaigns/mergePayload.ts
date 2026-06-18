import type { CampaignId, CampaignProfile, HomepagePayload } from '../types';
import { basePayload } from '../data/basePayload';
import { campaignProfiles } from '../data/campaigns';

// Merges campaign theme + extra blocks into the base operational payload
export function mergePayload(
  campaignId: CampaignId | null,
): {
  payload: HomepagePayload;
  overlay: CampaignProfile['overlay'];
  showConfetti: boolean;
} {
  if (!campaignId) {
    return { payload: basePayload, overlay: undefined, showConfetti: false };
  }

  const profile = campaignProfiles[campaignId];
  const extraBlocks = profile.extraBlocks ?? [];

  return {
    payload: {
      ...basePayload,
      theme: { ...basePayload.theme, ...profile.theme },
      blocks: [...extraBlocks, ...basePayload.blocks],
      meta: { campaignId },
    },
    overlay: profile.overlay,
    showConfetti: profile.assets.confetti ?? false,
  };
}

export function getCampaignProfile(campaignId: CampaignId): CampaignProfile {
  return campaignProfiles[campaignId];
}
