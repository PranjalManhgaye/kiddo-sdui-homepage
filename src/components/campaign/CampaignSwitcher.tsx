import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { CampaignId } from '../../types';
import { campaignList } from '../../data/campaigns';
import { useTheme } from '../../theme/ThemeProvider';
import { spacing, radius, typography } from '../../theme/tokens';

interface CampaignSwitcherProps {
  activeId: CampaignId | null;
  onSelect: (id: CampaignId | null) => void;
}

const CHIP_LABELS: Record<string, string> = {
  default: 'Home',
  back_to_school: 'School',
  summer_playhouse: 'Summer',
  mystery_carnival: 'Carnival',
};

const CHIP_EMOJI: Record<string, string> = {
  default: '🏠',
  back_to_school: '🎒',
  summer_playhouse: '🌊',
  mystery_carnival: '🎪',
};

export const CampaignSwitcher = memo(function CampaignSwitcher({
  activeId,
  onSelect,
}: CampaignSwitcherProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.wrap,
        { backgroundColor: theme.surface, borderBottomColor: theme.border },
      ]}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.row}>
          <Chip
            emoji={CHIP_EMOJI.default}
            label={CHIP_LABELS.default}
            active={activeId === null}
            accent={theme.primary}
            onPress={() => onSelect(null)}
          />
          {campaignList.map((c) => (
            <Chip
              key={c.id}
              emoji={CHIP_EMOJI[c.id]}
              label={CHIP_LABELS[c.id]}
              active={activeId === c.id}
              accent={c.theme.primary}
              onPress={() => onSelect(c.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
});

function Chip({
  emoji,
  label,
  active,
  accent,
  onPress,
}: {
  emoji: string;
  label: string;
  active: boolean;
  accent: string;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      style={[
        styles.chip,
        {
          backgroundColor: theme.mutedSurface,
          borderColor: theme.border,
        },
        active && { backgroundColor: accent, borderColor: accent },
      ]}
      onPress={onPress}
    >
      <Text style={styles.emoji}>{emoji}</Text>
      <Text
        style={[
          styles.chipText,
          { color: theme.chipText },
          active && styles.chipTextActive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingVertical: spacing.sm,
    paddingLeft: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    zIndex: 10,
    elevation: 10,
  },
  row: { flexDirection: 'row', gap: spacing.sm, paddingRight: spacing.lg },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  emoji: { fontSize: 14 },
  chipText: { ...typography.caption, fontWeight: '600' },
  chipTextActive: { color: '#FFF' },
});
