import type { HomepageBlock } from '../types';

const KNOWN_TYPES = new Set([
  'BANNER_HERO',
  'PRODUCT_GRID_2X2',
  'DYNAMIC_COLLECTION',
  'EVENT_BOOKING_ROW',
  'MYSTERY_COUPON_ROW',
  'LUNCHBOX_ROW',
]);

export function isValidBlock(block: unknown): block is HomepageBlock {
  if (!block || typeof block !== 'object') return false;
  const b = block as Record<string, unknown>;
  return typeof b.id === 'string' && typeof b.type === 'string' && b.id.length > 0;
}

// Strip corrupt nodes before they ever hit the feed
export function sanitizeBlocks(blocks: unknown[]): HomepageBlock[] {
  if (!Array.isArray(blocks)) return [];

  return blocks.filter((block): block is HomepageBlock => {
    if (!isValidBlock(block)) {
      if (__DEV__) console.warn('[safeParse] Dropped invalid block:', block);
      return false;
    }
    return true;
  });
}

export function isKnownBlockType(type: string): boolean {
  return KNOWN_TYPES.has(type);
}
