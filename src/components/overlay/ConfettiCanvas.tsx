import React, { memo, useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const PARTICLE_COUNT = 48;

const COLORS = ['#E63946', '#FFD700', '#FF6B6B', '#1E56FF', '#FFC107', '#FFFFFF'];

interface ParticleConfig {
  id: number;
  x: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  drift: number;
}

function buildParticles(): ParticleConfig[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
    id,
    x: Math.random() * SCREEN_W,
    size: 6 + Math.random() * 8,
    color: COLORS[id % COLORS.length],
    delay: Math.random() * 2000,
    duration: 2200 + Math.random() * 1800,
    drift: (Math.random() - 0.5) * 80,
  }));
}

const ConfettiPiece = memo(function ConfettiPiece({ config }: { config: ParticleConfig }) {
  const progress = useSharedValue(0);
  const spin = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      config.delay,
      withRepeat(
        withTiming(1, { duration: config.duration, easing: Easing.linear }),
        -1,
        false,
      ),
    );
    spin.value = withRepeat(
      withSequence(
        withTiming(360, { duration: config.duration, easing: Easing.linear }),
      ),
      -1,
      false,
    );
  }, [config, progress, spin]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: config.x + config.drift * progress.value },
      { translateY: -40 + progress.value * (SCREEN_H + 80) },
      { rotate: `${spin.value}deg` },
    ],
    opacity: progress.value < 0.9 ? 0.85 : (1 - progress.value) * 8,
  }));

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          width: config.size,
          height: config.size * 0.6,
          backgroundColor: config.color,
          borderRadius: config.id % 3 === 0 ? config.size : 2,
        },
        style,
      ]}
    />
  );
});

// Burst confetti canvas — decorative, pointerEvents none on parent
export const ConfettiCanvas = memo(function ConfettiCanvas() {
  const particles = useMemo(() => buildParticles(), []);

  return (
    <View style={styles.canvas} pointerEvents="none">
      {particles.map((p) => (
        <ConfettiPiece key={p.id} config={p} />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  canvas: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 101,
    overflow: 'hidden',
  },
  piece: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
