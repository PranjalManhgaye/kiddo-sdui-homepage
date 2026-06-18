import React, { memo, useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { BlockComponentProps, EventBookingRowBlock } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../../theme/tokens';

export const EventBookingRow = memo(function EventBookingRow({
  block,
  onAction,
}: BlockComponentProps) {
  const theme = useTheme();
  const { title, events } = (block as EventBookingRowBlock).data;

  return (
    <View style={styles.wrap}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.row}>
          {events.map((event) => (
            <EventCard key={event.id} event={event} theme={theme} onAction={onAction} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
});

interface EventCardProps {
  event: EventBookingRowBlock['data']['events'][0];
  theme: ReturnType<typeof useTheme>;
  onAction: BlockComponentProps['onAction'];
}

const EventCard = memo(function EventCard({ event, theme, onAction }: EventCardProps) {
  const handlePress = useCallback(() => {
    if (event.action) onAction(event.action);
  }, [event.action, onAction]);

  return (
    <Pressable
      style={[styles.card, shadows.card, { backgroundColor: theme.surface }]}
      onPress={handlePress}
    >
      <Image source={{ uri: event.imageUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>
          {event.name}
        </Text>
        <Text style={[styles.slots, { color: theme.textMuted }]}>{event.slots}</Text>
        <Text style={[styles.price, { color: theme.primary }]}>₹{event.price}</Text>
        <View style={[styles.bookBtn, { backgroundColor: theme.primary }]}>
          <Text style={styles.bookText}>Book Now</Text>
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg, paddingLeft: spacing.lg },
  title: { ...typography.title, marginBottom: spacing.md },
  scrollContent: { paddingBottom: spacing.sm, paddingRight: spacing.lg },
  row: { flexDirection: 'row', gap: spacing.md, paddingRight: spacing.lg },
  card: {
    width: 200,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 110 },
  info: { padding: spacing.md },
  name: { ...typography.bodyBold },
  slots: { ...typography.caption, marginTop: 4 },
  price: { ...typography.title, marginTop: spacing.sm },
  bookBtn: {
    marginTop: spacing.sm,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  bookText: { ...typography.bodyBold, color: '#FFF', fontSize: 13 },
});
