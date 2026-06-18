import type { CampaignId } from './campaign';

export interface ThemeMatrix {
  primary: string;
  secondary?: string;
  background: string;
  surface?: string;
  text?: string;
  accent?: string;
  campaignId?: CampaignId;
  /** Filled by ThemeProvider — not from payload */
  textMuted?: string;
  border?: string;
  mutedSurface?: string;
  handle?: string;
  divider?: string;
  chipText?: string;
  disabled?: string;
  isDark?: boolean;
}
