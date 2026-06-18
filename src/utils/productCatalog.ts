import type { HomepageBlock } from '../types';
import { FALLBACK_PRODUCT_IMAGE } from '../data/imageUrls';

export interface CatalogProduct {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  imageUrl: string;
}

const catalog = new Map<string, CatalogProduct>();

export function registerProduct(product: CatalogProduct) {
  catalog.set(product.id, product);
}

export function registerProductsFromBlocks(blocks: HomepageBlock[]) {
  for (const block of blocks) {
    if (!('data' in block) || !block.data) continue;

    if (block.type === 'PRODUCT_GRID_2X2') {
      const data = block.data as { products: CatalogProduct[] };
      data.products?.forEach(registerProduct);
    }

    if (
      block.type === 'DYNAMIC_COLLECTION' ||
      block.type === 'LUNCHBOX_ROW'
    ) {
      const data = block.data as { items: CatalogProduct[] };
      data.items?.forEach((item) =>
        registerProduct({
          id: item.id,
          name: item.name,
          price: item.price,
          mrp: item.mrp,
          imageUrl: item.imageUrl,
        }),
      );
    }
  }
}

export function getCatalogProduct(id: string): CatalogProduct | undefined {
  return catalog.get(id);
}

export function buildFallbackProduct(id: string): CatalogProduct {
  return {
    id,
    name: id.replace(/-/g, ' '),
    price: 0,
    imageUrl: FALLBACK_PRODUCT_IMAGE,
  };
}
