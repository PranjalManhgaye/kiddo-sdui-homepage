import React, { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useThemeStore } from '../../store/themeStore';
import { spacing } from '../../theme/tokens';

export const DarkModeToggle = memo(function DarkModeToggle() {
  const isDark = useThemeStore((s) => s.isDark);
  const toggle = useThemeStore((s) => s.toggle);

  return (
    <Pressable
      style={styles.btn}
      onPress={toggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Text style={styles.icon}>{isDark ? '☀️' : '🌙'}</Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  btn: { padding: spacing.sm },
  icon: { fontSize: 22 },
});
