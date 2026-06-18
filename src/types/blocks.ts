import type { Action } from './actions';
import type { ThemeMatrix } from './theme';
import type { CampaignId } from './campaign';

export type BlockType =
  | 'BANNER_HERO'
  | 'PRODUCT_GRID_2X2'
  | 'DYNAMIC_COLLECTION'
  | 'EVENT_BOOKING_ROW'
  | 'MYSTERY_COUPON_ROW'
  | 'LUNCHBOX_ROW'
  | string;

export interface Product {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  imageUrl: string;
  eta?: string;
  action?: Action;
}

export interface CollectionItem {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  imageUrl: string;
  badge?: string;
  action?: Action;
}

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface BannerHeroBlock extends BaseBlock {
  type: 'BANNER_HERO';
  data: {
    imageUrl: string;
    title: string;
    subtitle?: string;
    action?: Action;
  };
}

export interface ProductGridBlock extends BaseBlock {
  type: 'PRODUCT_GRID_2X2';
  data: {
    title?: string;
    products: Product[];
  };
}

export interface DynamicCollectionBlock extends BaseBlock {
  type: 'DYNAMIC_COLLECTION';
  data: {
    title: string;
    themeTag?: string;
    items: CollectionItem[];
  };
}

export interface EventBookingRowBlock extends BaseBlock {
  type: 'EVENT_BOOKING_ROW';
  data: {
    title: string;
    events: Array<{
      id: string;
      name: string;
      price: number;
      imageUrl: string;
      slots: string;
      action?: Action;
    }>;
  };
}

export interface MysteryCouponRowBlock extends BaseBlock {
  type: 'MYSTERY_COUPON_ROW';
  data: {
    title: string;
    couponCode: string;
    description: string;
    action?: Action;
  };
}

export interface LunchboxRowBlock extends BaseBlock {
  type: 'LUNCHBOX_ROW';
  data: {
    title: string;
    items: CollectionItem[];
  };
}

export type KnownBlock =
  | BannerHeroBlock
  | ProductGridBlock
  | DynamicCollectionBlock
  | EventBookingRowBlock
  | MysteryCouponRowBlock
  | LunchboxRowBlock;

export type HomepageBlock = KnownBlock | (BaseBlock & { data?: unknown });

export interface HomepagePayload {
  version: string;
  theme: ThemeMatrix;
  blocks: HomepageBlock[];
  meta?: { campaignId?: CampaignId };
}

export interface BlockComponentProps {
  block: KnownBlock;
  onAction: (action: Action) => void;
}
