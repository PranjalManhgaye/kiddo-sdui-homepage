import React, { memo, useCallback, useEffect } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { CartPanel } from './CartPanel';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, spacing } from '../../theme/tokens';

interface CartSheetProps {
  visible: boolean;
  onClose: () => void;
}

const DISMISS_DISTANCE = 90;

export const CartSheet = memo(function CartSheet({ visible, onClose }: CartSheetProps) {
  const theme = useTheme();
  const translateY = useSharedValue(0);

  useEffect(() => {
    if (visible) translateY.value = 0;
  }, [visible, translateY]);

  const finishClose = useCallback(() => {
    translateY.value = 0;
    onClose();
  }, [onClose, translateY]);

  const dismissSheet = useCallback(() => {
    translateY.value = withTiming(600, { duration: 220 }, (finished) => {
      if (finished) runOnJS(finishClose)();
    });
  }, [finishClose, translateY]);

  const snapBack = useCallback(() => {
    translateY.value = withSpring(0, { damping: 20, stiffness: 220 });
  }, [translateY]);

  const dragGesture = Gesture.Pan()
    .activeOffsetY(8)
    .onUpdate((e) => {
      if (e.translationY > 0) translateY.value = e.translationY;
    })
    .onEnd((e) => {
      if (e.translationY > DISMISS_DISTANCE || e.velocityY > 700) {
        runOnJS(dismissSheet)();
      } else {
        runOnJS(snapBack)();
      }
    });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <GestureHandlerRootView style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <Animated.View
          style={[styles.sheet, { backgroundColor: theme.surface }, sheetStyle]}
        >
          <GestureDetector gesture={dragGesture}>
            <View style={styles.dragZone}>
              <View style={[styles.handle, { backgroundColor: theme.handle }]} />
            </View>
          </GestureDetector>
          <CartPanel />
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
});

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: {
    maxHeight: '85%',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingBottom: spacing.xxl,
    overflow: 'hidden',
  },
  dragZone: { paddingBottom: spacing.xs },
  handle: {
    width: 48,
    height: 5,
    borderRadius: 3,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
});
