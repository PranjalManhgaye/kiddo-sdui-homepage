import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useCartStore, useCartLines, useCartSubtotal, useCartTotal } from '../../store/cartStore';
import { useTheme } from '../../theme/ThemeProvider';
import { radius, shadows, spacing, typography } from '../../theme/tokens';
import type { CartLine } from '../../store/cartStore';

interface CartPanelProps {
  onBrowseHome?: () => void;
}

export const CartPanel = memo(function CartPanel({ onBrowseHome }: CartPanelProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const lines = useCartLines();
  const subtotal = useCartSubtotal();
  const totalCount = useCartTotal();
  const add = useCartStore((s) => s.add);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  return (
    <View style={styles.wrap}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={[styles.title, { color: theme.text }]}>My Cart</Text>
        <Text style={[styles.itemCount, { color: theme.textMuted }]}>
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </Text>
      </View>

      {lines.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>Your cart is empty</Text>
          <Text style={[styles.emptyDesc, { color: theme.textMuted }]}>
            Add baby essentials, snacks, and school supplies from the homepage
          </Text>
          {onBrowseHome ? (
            <Pressable
              style={[styles.browseBtn, { backgroundColor: theme.primary }]}
              onPress={onBrowseHome}
            >
              <Text style={styles.browseText}>Browse Home</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <ScrollView
          style={styles.listWrap}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {lines.map((item) => (
            <CartRow
              key={item.product.id}
              line={item}
              theme={theme}
              onAdd={() => add(item.product.id)}
              onRemove={() => remove(item.product.id)}
            />
          ))}
        </ScrollView>
      )}

      <View style={[styles.footer, shadows.elevated, { backgroundColor: theme.surface }]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: theme.text }]}>Subtotal</Text>
          <Text style={[styles.totalValue, { color: theme.text }]}>₹{subtotal}</Text>
        </View>
        <Pressable
          style={[
            styles.checkoutBtn,
            { backgroundColor: lines.length ? theme.primary : theme.disabled },
          ]}
          disabled={lines.length === 0}
        >
          <Text style={styles.checkoutText}>
            {lines.length ? 'Proceed to Checkout' : 'Add items to continue'}
          </Text>
        </Pressable>
        {lines.length > 0 ? (
          <Pressable onPress={clear} style={styles.clearBtn}>
            <Text style={styles.clearText}>Clear cart</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
});

const CartRow = memo(function CartRow({
  line,
  theme,
  onAdd,
  onRemove,
}: {
  line: CartLine;
  theme: ReturnType<typeof useTheme>;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const { product, qty } = line;

  return (
    <View style={[styles.row, { borderBottomColor: theme.divider }]}>
      <Image source={{ uri: product.imageUrl }} style={styles.thumb} contentFit="cover" />
      <View style={styles.rowInfo}>
        <Text style={[styles.rowName, { color: theme.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[styles.rowPrice, { color: theme.text }]}>₹{product.price}</Text>
      </View>
      <View style={[styles.stepper, { borderColor: theme.primary }]}>
        <Pressable style={[styles.stepBtn, { backgroundColor: theme.mutedSurface }]} onPress={onRemove}>
          <Text style={[styles.stepText, { color: theme.primary }]}>−</Text>
        </Pressable>
        <Text style={[styles.stepQty, { color: theme.text }]}>{qty}</Text>
        <Pressable style={[styles.stepBtn, { backgroundColor: theme.mutedSurface }]} onPress={onAdd}>
          <Text style={[styles.stepText, { color: theme.primary }]}>+</Text>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: { ...typography.heading },
  itemCount: { ...typography.caption },
  listWrap: { flex: 1 },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  emptyIcon: { fontSize: 56, marginBottom: spacing.lg },
  emptyTitle: { ...typography.title, marginBottom: spacing.xs },
  emptyDesc: { ...typography.body, textAlign: 'center', marginBottom: spacing.xl },
  browseBtn: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
  },
  browseText: { ...typography.bodyBold, color: '#FFF' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  thumb: { width: 56, height: 56, borderRadius: radius.md },
  rowInfo: { flex: 1 },
  rowName: { ...typography.body },
  rowPrice: { ...typography.bodyBold, marginTop: 4 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  stepBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 18, fontWeight: '600', lineHeight: 20 },
  stepQty: { ...typography.bodyBold, minWidth: 28, textAlign: 'center' },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  totalLabel: { ...typography.body },
  totalValue: { ...typography.heading },
  checkoutBtn: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  checkoutText: { ...typography.bodyBold, color: '#FFF' },
  clearBtn: { alignItems: 'center', marginTop: spacing.md },
  clearText: { ...typography.caption, color: '#E63946', fontWeight: '600' },
});
