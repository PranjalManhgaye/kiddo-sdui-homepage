import React, { memo, useCallback, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { Action } from '../../types';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/imageUrls';
import { useCartQuantity } from '../../store/cartStore';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../../theme/tokens';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  imageUrl: string;
  eta?: string;
  badge?: string;
  compact?: boolean;
  action?: Action;
  onAction: (action: Action) => void;
}

// Only re-renders when THIS product's cart qty changes
export const ProductCard = memo(function ProductCard({
  id,
  name,
  price,
  mrp,
  imageUrl,
  eta,
  badge,
  compact,
  action,
  onAction,
}: ProductCardProps) {
  const theme = useTheme();
  const qty = useCartQuantity(id);
  const [imgSrc, setImgSrc] = useState(imageUrl);

  const handleAdd = useCallback(() => {
    const act = action ?? { type: 'ADD_TO_CART' as const, payload: { id } };
    onAction(act);
  }, [action, id, onAction]);

  const handleRemove = useCallback(() => {
    onAction({ type: 'REMOVE_FROM_CART', payload: { id } });
  }, [id, onAction]);

  return (
    <View style={[styles.card, compact && styles.compact, shadows.card, { backgroundColor: theme.surface }]}>
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: imgSrc }}
          style={styles.image}
          contentFit="cover"
          transition={200}
          cachePolicy="memory-disk"
          onError={() => setImgSrc(FALLBACK_PRODUCT_IMAGE)}
        />
        {badge ? (
          <View style={[styles.badge, { backgroundColor: theme.accent ?? '#FFC107' }]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, compact && styles.compactName, { color: theme.text }]} numberOfLines={2}>
          {name}
        </Text>
        {eta && !compact ? (
          <Text style={[styles.eta, { color: theme.textMuted }]}>{eta} delivery</Text>
        ) : null}
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: theme.text }]}>₹{price}</Text>
          {mrp ? <Text style={[styles.mrp, { color: theme.textMuted }]}>₹{mrp}</Text> : null}
        </View>
        {qty > 0 ? (
          <View style={[styles.stepper, { borderColor: theme.primary }]}>
            <Pressable
              style={[styles.stepBtn, { backgroundColor: theme.mutedSurface }]}
              onPress={handleRemove}
            >
              <Text style={[styles.stepText, { color: theme.primary }]}>−</Text>
            </Pressable>
            <Text style={[styles.stepQty, { color: theme.text }]}>{qty}</Text>
            <Pressable
              style={[styles.stepBtn, { backgroundColor: theme.mutedSurface }]}
              onPress={handleAdd}
            >
              <Text style={[styles.stepText, { color: theme.primary }]}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={[styles.cta, { backgroundColor: theme.primary }]}
            onPress={handleAdd}
          >
            <Text style={styles.ctaText}>ADD</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    flex: 1,
  },
  compact: { width: 140 },
  compactName: { minHeight: 34, fontSize: 13, lineHeight: 17 },
  imageWrap: { position: 'relative', aspectRatio: 1 },
  image: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  badgeText: { ...typography.caption, fontWeight: '700', color: '#1A1A1A' },
  info: { padding: spacing.sm },
  name: {
    ...typography.body,
    minHeight: 40,
    fontFamily: Platform.OS === 'android' ? 'sans-serif' : 'System',
  },
  eta: { ...typography.caption, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  price: {
    ...typography.bodyBold,
    fontSize: 15,
    fontFamily: Platform.OS === 'android' ? 'sans-serif-medium' : 'System',
  },
  mrp: { ...typography.caption, textDecorationLine: 'line-through' },
  cta: {
    marginTop: spacing.sm,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  ctaText: { ...typography.bodyBold, color: '#FFF', fontSize: 13 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  stepBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  stepText: { fontSize: 16, fontWeight: '700' },
  stepQty: { ...typography.bodyBold, minWidth: 28, textAlign: 'center' },
});
