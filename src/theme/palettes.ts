import type { ThemeMatrix } from '../types';

export const lightSemantic = {
  textMuted: '#6B7280',
  border: '#E8EAED',
  mutedSurface: '#F7F8FA',
  handle: '#C4C9D0',
  divider: '#F3F4F6',
  chipText: '#374151',
  disabled: '#D1D5DB',
  isDark: false,
} as const;

export const darkSemantic = {
  background: '#121212',
  surface: '#1E1E1E',
  text: '#F5F5F5',
  textMuted: '#9CA3AF',
  border: '#2D2D2D',
  mutedSurface: '#2A2A2A',
  handle: '#4B5563',
  divider: '#2D2D2D',
  chipText: '#D1D5DB',
  disabled: '#4B5563',
  isDark: true,
} as const;

export function resolveTheme(campaignTheme: ThemeMatrix, isDark: boolean): ThemeMatrix {
  const base = { ...campaignTheme };

  if (!isDark) {
    return { ...base, ...lightSemantic };
  }

  // Keep campaign primary / accent / secondary — only swap neutral surfaces
  return {
    ...base,
    background: darkSemantic.background,
    surface: darkSemantic.surface,
    text: darkSemantic.text,
    textMuted: darkSemantic.textMuted,
    border: darkSemantic.border,
    mutedSurface: darkSemantic.mutedSurface,
    handle: darkSemantic.handle,
    divider: darkSemantic.divider,
    chipText: darkSemantic.chipText,
    disabled: darkSemantic.disabled,
    isDark: true,
  };
}
