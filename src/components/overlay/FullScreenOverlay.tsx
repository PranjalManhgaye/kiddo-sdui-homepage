import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import LottieView from 'lottie-react-native';
import type { CampaignOverlay } from '../../types';
import { pexelsJpegFromWebp } from '../../data/imageUrls';
import { useTheme } from '../../theme/ThemeProvider';
import { ConfettiCanvas } from './ConfettiCanvas';

interface FullScreenOverlayProps {
  overlay?: CampaignOverlay;
  /** Mystery Gift Carnival — overlapping burst layer on top of Lottie */
  showConfetti?: boolean;
}

// Decorative only — lives inside the feed, behind FlashList; taps pass through
export const FullScreenOverlay = memo(function FullScreenOverlay({
  overlay,
  showConfetti = false,
}: FullScreenOverlayProps) {
  const theme = useTheme();
  const [useFallback, setUseFallback] = useState(false);

  const placement = overlay?.placement ?? 'full';
  const baseOpacity = overlay?.opacity ?? 0.12;
  const opacity = theme.isDark ? Math.min(baseOpacity * 1.5, 0.28) : baseOpacity;

  const imageUri = useMemo(() => {
    if (!overlay || overlay.format !== 'webp') return null;
    if (useFallback) return pexelsJpegFromWebp(overlay.animation_url);
    return overlay.animation_url;
  }, [overlay, useFallback]);

  const onImageError = useCallback(() => {
    if (!useFallback) setUseFallback(true);
  }, [useFallback]);

  useEffect(() => {
    setUseFallback(false);
  }, [overlay?.animation_url]);

  if (!overlay && !showConfetti) return null;

  const placementStyle =
    placement === 'top'
      ? styles.topBand
      : placement === 'bottom'
        ? styles.bottomBand
        : styles.fullBand;

  return (
    <>
      {overlay ? (
        <View
          style={[styles.container, placementStyle, { opacity }]}
          pointerEvents="none"
        >
          {overlay.format === 'tint' ? (
            <View style={[styles.tint, { backgroundColor: overlay.animation_url }]} />
          ) : overlay.format === 'webp' && imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.media}
              contentFit="cover"
              contentPosition={placement === 'bottom' ? 'bottom' : 'center'}
              cachePolicy="memory-disk"
              transition={300}
              onError={onImageError}
            />
          ) : overlay.format === 'lottie' ? (
            <LottieView
              source={{ uri: overlay.animation_url }}
              autoPlay
              loop
              style={styles.media}
              resizeMode="cover"
            />
          ) : null}
        </View>
      ) : null}

      {showConfetti ? <ConfettiCanvas /> : null}
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  fullBand: {
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topBand: {
    top: 0,
    left: 0,
    right: 0,
    bottom: undefined,
    height: 200,
  },
  bottomBand: {
    top: undefined,
    left: 0,
    right: 0,
    bottom: 0,
    height: '42%',
  },
  media: {
    ...StyleSheet.absoluteFillObject,
  },
  tint: {
    ...StyleSheet.absoluteFillObject,
  },
});
