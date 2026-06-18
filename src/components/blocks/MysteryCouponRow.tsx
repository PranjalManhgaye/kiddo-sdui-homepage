import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BlockComponentProps, MysteryCouponRowBlock } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../../theme/tokens';

export const MysteryCouponRow = memo(function MysteryCouponRow({
  block,
  onAction,
}: BlockComponentProps) {
  const theme = useTheme();
  const { title, couponCode, description, action } = (block as MysteryCouponRowBlock).data;

  const handlePress = useCallback(() => {
    if (action) onAction(action);
  }, [action, onAction]);

  return (
    <Pressable onPress={handlePress} style={styles.wrap}>
      <View style={[styles.card, shadows.elevated, { backgroundColor: theme.primary }]}>
        <Text style={styles.emoji}>🎁</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        <View style={styles.codeBox}>
          <Text style={styles.codeLabel}>Your code</Text>
          <Text style={[styles.code, { color: theme.primary }]}>{couponCode}</Text>
        </View>
        <Text style={styles.tapHint}>Tap to apply coupon</Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  card: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
  },
  emoji: { fontSize: 40, marginBottom: spacing.sm },
  title: { ...typography.heading, color: '#FFF', textAlign: 'center' },
  desc: {
    ...typography.body,
    color: '#FFF',
    opacity: 0.9,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  codeBox: {
    backgroundColor: '#FFF',
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  codeLabel: { ...typography.caption, color: '#6B7280' },
  code: { ...typography.hero, marginTop: 4 },
  tapHint: { ...typography.caption, color: '#FFF', marginTop: spacing.md, opacity: 0.8 },
});
