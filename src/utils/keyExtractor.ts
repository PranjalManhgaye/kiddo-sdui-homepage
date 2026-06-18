import type { HomepageBlock } from '../types';

export function blockKeyExtractor(item: HomepageBlock): string {
  return item.id;
}
