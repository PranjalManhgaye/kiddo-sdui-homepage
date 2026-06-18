import React, { memo } from 'react';
import type { Action, HomepageBlock, KnownBlock } from '../types';
import { resolveBlock } from './ComponentRegistry';

interface BlockRendererProps {
  block: HomepageBlock;
  onAction: (action: Action) => void;
}

function isKnownBlock(block: HomepageBlock): block is KnownBlock {
  return 'data' in block && block.data !== undefined;
}

export const BlockRenderer = memo(function BlockRenderer({
  block,
  onAction,
}: BlockRendererProps) {
  const Component = resolveBlock(block.type);

  // Registry miss — drop quietly, siblings keep rendering
  if (!Component || !isKnownBlock(block)) {
    if (__DEV__ && block.type) {
      console.warn('[Registry] Unknown block type dropped:', block.type);
    }
    return null;
  }

  return <Component block={block} onAction={onAction} />;
});
