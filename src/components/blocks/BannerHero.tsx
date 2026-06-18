import React, { memo, useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { BlockComponentProps, BannerHeroBlock } from '../../types';
import { FALLBACK_PRODUCT_IMAGE, HERO_IMAGES } from '../../data/imageUrls';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../../theme/tokens';

export const BannerHero = memo(function BannerHero({
  block,
  onAction,
}: BlockComponentProps) {
  const theme = useTheme();
  const { imageUrl, title, subtitle, action } = (block as BannerHeroBlock).data;
  const [imgSrc, setImgSrc] = useState(imageUrl);

  const handlePress = useCallback(() => {
    if (action) onAction(action);
  }, [action, onAction]);

  return (
    <Pressable onPress={handlePress} style={styles.wrap}>
      <View style={[styles.card, shadows.elevated]}>
        <Image
          source={{ uri: imgSrc }}
          style={styles.image}
          contentFit="cover"
          transition={300}
          cachePolicy="memory-disk"
          onError={() => setImgSrc(HERO_IMAGES.kidsEssentials || FALLBACK_PRODUCT_IMAGE)}
        />
        <View style={[styles.scrim, { backgroundColor: theme.primary + '99' }]} />
        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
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
    overflow: 'hidden',
    height: 180,
  },
  image: StyleSheet.absoluteFillObject,
  scrim: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.45,
  },
  textWrap: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
  title: { ...typography.hero, color: '#FFF' },
  subtitle: { ...typography.body, color: '#FFF', marginTop: spacing.xs, opacity: 0.9 },
});
