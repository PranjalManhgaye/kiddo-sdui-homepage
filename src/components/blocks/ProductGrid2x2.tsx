import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { BlockComponentProps, ProductGridBlock } from '../../types';
import { ProductCard } from '../product/ProductCard';
import { SectionHeader } from '../ui/Card';
import { spacing } from '../../theme/tokens';

export const ProductGrid2x2 = memo(function ProductGrid2x2({
  block,
  onAction,
}: BlockComponentProps) {
  const { title, products } = (block as ProductGridBlock).data;

  return (
    <View style={styles.wrap}>
      {title ? <SectionHeader title={title} /> : null}
      <View style={styles.grid}>
        {products.map((product) => (
          <View key={product.id} style={styles.cell}>
            <ProductCard
              id={product.id}
              name={product.name}
              price={product.price}
              mrp={product.mrp}
              imageUrl={product.imageUrl}
              eta={product.eta}
              action={product.action}
              onAction={onAction}
            />
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  cell: { width: '47.5%' },
});
