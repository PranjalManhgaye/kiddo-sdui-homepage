import React, { memo, useCallback } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, spacing, typography } from '../../theme/tokens';

export type AppTabId = 'home' | 'cart' | 'profile';

interface BottomTabBarProps {
  activeTab: AppTabId;
  onTabPress: (tab: AppTabId) => void;
  cartCount: number;
}

const TABS: { id: AppTabId; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'cart', label: 'Cart', icon: '🛒' },
  { id: 'profile', label: 'Profile', icon: '👤' },
];

export const TAB_BAR_FLOAT_HEIGHT = 68;

function hexWithAlpha(hex: string, alpha: number): string {
  if (!hex.startsWith('#') || hex.length !== 7) return hex;
  const a = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${a}`;
}

const TabItem = memo(function TabItem({
  tab,
  active,
  showBadge,
  cartCount,
  onPress,
  primary,
  textMuted,
}: {
  tab: (typeof TABS)[number];
  active: boolean;
  showBadge: boolean;
  cartCount: number;
  onPress: () => void;
  primary: string;
  textMuted: string;
}) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const pressIn = useCallback(() => {
    scale.value = withSpring(0.92, { damping: 15, stiffness: 400 });
  }, [scale]);

  const pressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 12, stiffness: 280 });
  }, [scale]);

  return (
    <Pressable
      style={styles.tab}
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Animated.View
        style={[
          styles.tabInner,
          animStyle,
          active && {
            backgroundColor: hexWithAlpha(primary, 0.14),
            borderColor: hexWithAlpha(primary, 0.35),
          },
        ]}
      >
        <View style={styles.iconWrap}>
          <Text style={[styles.icon, active && styles.iconActive]}>{tab.icon}</Text>
          {showBadge ? (
            <View style={[styles.badge, { backgroundColor: primary }]}>
              <Text style={styles.badgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
            </View>
          ) : null}
        </View>
        <Text
          style={[
            styles.label,
            { color: active ? primary : textMuted },
            active && styles.labelActive,
          ]}
        >
          {tab.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
});

export const BottomTabBar = memo(function BottomTabBar({
  activeTab,
  onTabPress,
  cartCount,
}: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, spacing.sm);

  return (
    <View style={[styles.outer, { paddingBottom: bottomPad }]}>
      <View
        style={[
          styles.bar,
          styles.barShadow,
          {
            backgroundColor: theme.surface,
            borderColor: hexWithAlpha(theme.border ?? '#E8EAED', theme.isDark ? 0.6 : 1),
          },
        ]}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          const showBadge = tab.id === 'cart' && cartCount > 0;

          return (
            <TabItem
              key={tab.id}
              tab={tab}
              active={active}
              showBadge={showBadge}
              cartCount={cartCount}
              onPress={() => onTabPress(tab.id)}
              primary={theme.primary}
              textMuted={theme.textMuted ?? '#6B7280'}
            />
          );
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: TAB_BAR_FLOAT_HEIGHT,
    borderRadius: radius.pill + 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
  },
  barShadow: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.14,
      shadowRadius: 20,
    },
    android: { elevation: 12 },
    default: {},
  }) as object,
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.xl + 4,
    borderWidth: 1,
    borderColor: 'transparent',
    gap: 3,
  },
  iconWrap: {
    position: 'relative',
  },
  icon: { fontSize: 22 },
  iconActive: { fontSize: 24 },
  badge: {
    position: 'absolute',
    top: -6,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  label: { ...typography.caption, fontWeight: '500', fontSize: 11 },
  labelActive: { fontWeight: '700', fontSize: 12 },
});
