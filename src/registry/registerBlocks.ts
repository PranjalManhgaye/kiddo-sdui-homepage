import { BannerHero } from '../components/blocks/BannerHero';
import { DynamicCollection } from '../components/blocks/DynamicCollection';
import { EventBookingRow } from '../components/blocks/EventBookingRow';
import { LunchboxRow } from '../components/blocks/LunchboxRow';
import { MysteryCouponRow } from '../components/blocks/MysteryCouponRow';
import { ProductGrid2x2 } from '../components/blocks/ProductGrid2x2';
import { registerBlock } from './ComponentRegistry';

let registered = false;

export function registerAllBlocks() {
  if (registered) return;
  registered = true;

  registerBlock('BANNER_HERO', BannerHero);
  registerBlock('PRODUCT_GRID_2X2', ProductGrid2x2);
  registerBlock('DYNAMIC_COLLECTION', DynamicCollection);
  registerBlock('LUNCHBOX_ROW', LunchboxRow);
  registerBlock('EVENT_BOOKING_ROW', EventBookingRow);
  registerBlock('MYSTERY_COUPON_ROW', MysteryCouponRow);
}
