import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { BlockComponentProps, LunchboxRowBlock, CollectionItem } from '../../types';
import { ProductCard } from '../product/ProductCard';
import { SectionHeader } from '../ui/Card';
import { horizontalProductRow, spacing } from '../../theme/tokens';

const ITEM_WIDTH = horizontalProductRow.itemWidth;
const LIST_HEIGHT = horizontalProductRow.listHeight;

export const LunchboxRow = memo(function LunchboxRow({
  block,
  onAction,
}: BlockComponentProps) {
  const { title, items } = (block as LunchboxRowBlock).data;

  const renderItem = useCallback(
    ({ item }: { item: CollectionItem }) => (
      <View style={styles.item}>
        <ProductCard
          id={item.id}
          name={item.name}
          price={item.price}
          mrp={item.mrp}
          imageUrl={item.imageUrl}
          badge={item.badge}
          compact
          action={item.action}
          onAction={onAction}
        />
      </View>
    ),
    [onAction],
  );

  return (
    <View style={styles.wrap}>
      <SectionHeader title={title} subtitle="Back to School picks" />
      <View style={styles.listContainer}>
        <FlashList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          nestedScrollEnabled
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  listContainer: {
    height: LIST_HEIGHT,
    overflow: 'visible',
  },
  listContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  item: { width: ITEM_WIDTH, marginRight: spacing.md },
});
