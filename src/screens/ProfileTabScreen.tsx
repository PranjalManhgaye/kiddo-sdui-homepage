import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../store/themeStore';
import { useTheme } from '../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../theme/tokens';

export const ProfileTabScreen = memo(function ProfileTabScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const isDark = useThemeStore((s) => s.isDark);
  const toggleDark = useThemeStore((s) => s.toggle);

  return (
    <ScrollView
      style={styles.wrap}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.avatar, { backgroundColor: theme.mutedSurface }]}>
        <Text style={styles.avatarEmoji}>👨‍👩‍👧</Text>
      </View>
      <Text style={[styles.name, { color: theme.text }]}>Parent Account</Text>
      <Text style={[styles.sub, { color: theme.textMuted }]}>
        kiddo member · Bangalore
      </Text>

      <View style={[styles.card, shadows.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Preferences</Text>
        <Pressable style={styles.row} onPress={toggleDark}>
          <View style={styles.rowLeft}>
            <Text style={styles.rowIcon}>{isDark ? '☀️' : '🌙'}</Text>
            <View>
              <Text style={[styles.rowLabel, { color: theme.text }]}>Dark mode</Text>
              <Text style={[styles.rowHint, { color: theme.textMuted }]}>
                {isDark ? 'On — easier on eyes at night' : 'Off — bright & crisp'}
              </Text>
            </View>
          </View>
          <View
            style={[
              styles.toggle,
              {
                backgroundColor: isDark ? theme.primary : theme.border,
              },
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                isDark && styles.toggleKnobOn,
                { backgroundColor: theme.surface },
              ]}
            />
          </View>
        </Pressable>
      </View>

      <View style={[styles.card, shadows.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Account</Text>
        <ProfileRow icon="📍" label="Saved addresses" hint="Home · Koramangala" theme={theme} />
        <ProfileRow icon="💳" label="Payment methods" hint="UPI · •••• 4242" theme={theme} />
        <ProfileRow icon="📦" label="Order history" hint="No orders yet" theme={theme} last />
      </View>

      <View style={[styles.card, shadows.card, { backgroundColor: theme.surface }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Support</Text>
        <ProfileRow icon="💬" label="Help & chat" hint="We reply in under 2 min" theme={theme} />
        <ProfileRow icon="⭐" label="Rate kiddo" hint="Share your experience" theme={theme} last />
      </View>
    </ScrollView>
  );
});

function ProfileRow({
  icon,
  label,
  hint,
  theme,
  last,
}: {
  icon: string;
  label: string;
  hint: string;
  theme: ReturnType<typeof useTheme>;
  last?: boolean;
}) {
  return (
    <Pressable
      style={[styles.row, !last && { borderBottomColor: theme.divider, borderBottomWidth: 1 }]}
    >
      <View style={styles.rowLeft}>
        <Text style={styles.rowIcon}>{icon}</Text>
        <View>
          <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
          <Text style={[styles.rowHint, { color: theme.textMuted }]}>{hint}</Text>
        </View>
      </View>
      <Text style={[styles.chevron, { color: theme.textMuted }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  avatarEmoji: { fontSize: 36 },
  name: { ...typography.heading, textAlign: 'center' },
  sub: { ...typography.caption, textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.xl },
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  cardTitle: { ...typography.bodyBold, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 },
  rowIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  rowLabel: { ...typography.bodyBold },
  rowHint: { ...typography.caption, marginTop: 2 },
  chevron: { fontSize: 22, fontWeight: '300' },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: radius.pill,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignSelf: 'flex-start',
  },
  toggleKnobOn: { alignSelf: 'flex-end' },
});
