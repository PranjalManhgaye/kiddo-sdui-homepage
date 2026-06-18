import React, { memo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { radius, spacing } from '../../theme/tokens';

export const BlockSkeleton = memo(function BlockSkeleton() {
  return (
    <View style={styles.wrap}>
      <View style={[styles.bar, styles.titleBar]} />
      <View style={styles.row}>
        <View style={styles.box} />
        <View style={styles.box} />
      </View>
    </View>
  );
});

export const PageLoader = memo(function PageLoader() {
  return (
    <View style={styles.loader}>
      <ActivityIndicator size="large" color="#0C831F" />
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  bar: {
    backgroundColor: '#E8EAED',
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  titleBar: { height: 20, width: '40%' },
  row: { flexDirection: 'row', gap: spacing.md },
  box: {
    flex: 1,
    height: 160,
    backgroundColor: '#E8EAED',
    borderRadius: radius.lg,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
