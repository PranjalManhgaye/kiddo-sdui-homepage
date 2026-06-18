import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { BlockComponentProps, DynamicCollectionBlock, CollectionItem } from '../../types';
import { ProductCard } from '../product/ProductCard';
import { SectionHeader } from '../ui/Card';
import { horizontalProductRow, spacing } from '../../theme/tokens';

const ITEM_WIDTH = horizontalProductRow.itemWidth;
const LIST_HEIGHT = horizontalProductRow.listHeight;

// Horizontal list nested in vertical feed — fixed height stops parent remeasuring
export const DynamicCollection = memo(function DynamicCollection({
  block,
  onAction,
}: BlockComponentProps) {
  const { title, themeTag, items } = (block as DynamicCollectionBlock).data;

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

  const keyExtractor = useCallback((item: CollectionItem) => item.id, []);

  return (
    <View style={styles.wrap}>
      <SectionHeader title={title} subtitle={themeTag} />
      <View style={styles.listContainer}>
        <FlashList
          data={items}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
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
