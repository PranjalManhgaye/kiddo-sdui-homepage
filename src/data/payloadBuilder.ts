// Builds the heavy mock payload — also used to write homepage-payload.json
import type { HomepagePayload, Product, CollectionItem } from '../types';
import { HERO_IMAGES, productImage, collectionImage } from './imageUrls';

const productNames = [
  'Organic Baby Cereal', 'Soft Cotton Onesie', 'BPA-Free Sipper', 'Diaper Pack XL',
  'Fruit Puree Combo', 'Plush Teddy Bear', 'Kids Toothbrush Set', 'Sunscreen SPF 50',
  'Story Book Bundle', 'Building Blocks 50pc', 'Wet Wipes 3-Pack', 'Baby Shampoo',
  'Color Pencils 24pc', 'School Backpack', 'Lunch Box Steel', 'Water Bottle 500ml',
  'Sketch Pen Set', 'Notebook A4 Pack', 'Geometry Box', 'Eraser & Sharpener',
  'Snack Bars 6pc', 'Dry Fruits Mix', 'Juice Tetra Pack', 'Cookies Assorted',
  'Banana Chips', 'Makhana Roasted', 'Yogurt Cups', 'Cheese Slices',
  'Formula Milk 400g', 'Rash Cream', 'Baby Oil', 'Nail Clipper Set',
  'Bath Toys 5pc', 'Hooded Towel', 'Socks Pack 6', 'Hair Clips Set',
  'Face Mask Kids', 'Hand Sanitizer', 'Protein Bar', 'Granola Mix',
  'Pencil Pouch', 'Sticky Notes', 'Highlighter Set', 'Scale 30cm',
  'Glue Stick 3pc', 'Craft Paper', 'Paint Brush Set', 'Clay Modelling',
  'Flash Cards ABC', 'Puzzle 48pc', 'Board Game Junior', 'Sticker Book',
  'Night Light', 'Room Freshener', 'Laundry Detergent', 'Fabric Softener',
  'Dish Wash Liquid', 'Tissue Box 4pc', 'Garbage Bags', 'Floor Cleaner',
  'Mosquito Repellent', 'Band Aid Box', 'Thermometer Digital', 'Vitamins Gummies',
  'Protein Shake', 'Electrolyte Drink', 'Coconut Water', 'Cold Coffee',
];

function makeProduct(i: number): Product {
  const id = `prod-${i}`;
  return {
    id,
    name: productNames[i % productNames.length],
    price: 49 + (i % 20) * 25,
    mrp: 99 + (i % 20) * 30,
    imageUrl: productImage(i),
    eta: `${8 + (i % 15)} min`,
    action: { type: 'ADD_TO_CART', payload: { id } },
  };
}

function makeCollectionItem(i: number, prefix: string): CollectionItem {
  const id = `${prefix}-${i}`;
  return {
    id,
    name: productNames[(i + 5) % productNames.length],
    price: 29 + (i % 12) * 20,
    mrp: 59 + (i % 12) * 25,
    imageUrl: collectionImage(i, 3),
    badge: i % 3 === 0 ? 'HOT' : undefined,
    action: { type: 'ADD_TO_CART', payload: { id } },
  };
}

export function buildHomepagePayload(): HomepagePayload {
  const blocks: HomepagePayload['blocks'] = [
    {
      id: 'hero-1',
      type: 'BANNER_HERO',
      data: {
        imageUrl: HERO_IMAGES.kidsEssentials,
        title: 'Kids Essentials',
        subtitle: 'Delivered in 10 minutes',
        action: { type: 'DEEP_LINK', payload: { url: '/category/essentials' } },
      },
    },
    {
      id: 'grid-1',
      type: 'PRODUCT_GRID_2X2',
      data: {
        title: 'Top Picks for Toddlers',
        products: [0, 1, 2, 3].map(makeProduct),
      },
    },
    {
      id: 'collection-1',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Snacks under ₹99',
        themeTag: 'budget',
        items: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => makeCollectionItem(i, 'snack')),
      },
    },
    {
      id: 'hero-2',
      type: 'BANNER_HERO',
      data: {
        imageUrl: HERO_IMAGES.babyCareWeek,
        title: 'Baby Care Week',
        subtitle: 'Up to 40% off',
        action: { type: 'DEEP_LINK', payload: { url: '/category/baby-care' } },
      },
    },
    {
      id: 'grid-2',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Bestsellers', products: [4, 5, 6, 7].map(makeProduct) },
    },
    {
      id: 'collection-2',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Summer Essentials',
        themeTag: 'summer',
        items: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => makeCollectionItem(i, 'summer')),
      },
    },
    {
      id: 'grid-3',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Diapers & Wipes', products: [8, 9, 10, 11].map(makeProduct) },
    },
    {
      id: 'collection-3',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Toys & Games',
        items: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => makeCollectionItem(i, 'toy')),
      },
    },
    {
      id: 'grid-4',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Feeding Essentials', products: [12, 13, 14, 15].map(makeProduct) },
    },
    {
      id: 'collection-4',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Organic Picks',
        items: [0, 1, 2, 3, 4, 5].map((i) => makeCollectionItem(i, 'organic')),
      },
    },
    {
      id: 'hero-3',
      type: 'BANNER_HERO',
      data: {
        imageUrl: HERO_IMAGES.schoolSupplies,
        title: 'School Supplies',
        subtitle: 'Everything for the new term',
        action: { type: 'DEEP_LINK', payload: { url: '/category/school' } },
      },
    },
    {
      id: 'grid-5',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Stationery', products: [16, 17, 18, 19].map(makeProduct) },
    },
    {
      id: 'collection-5',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Health & Wellness',
        items: [0, 1, 2, 3, 4, 5, 6].map((i) => makeCollectionItem(i, 'health')),
      },
    },
    {
      id: 'grid-6',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Bath & Skin', products: [20, 21, 22, 23].map(makeProduct) },
    },
    {
      id: 'collection-6',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Late Night Cravings',
        items: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => makeCollectionItem(i, 'late')),
      },
    },
    {
      id: 'grid-7',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'New Arrivals', products: [24, 25, 26, 27].map(makeProduct) },
    },
    {
      id: 'collection-7',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Party Supplies',
        items: [0, 1, 2, 3, 4, 5].map((i) => makeCollectionItem(i, 'party')),
      },
    },
    {
      id: 'grid-8',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Home Essentials', products: [28, 29, 30, 31].map(makeProduct) },
    },
    {
      id: 'collection-8',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Mom Picks',
        items: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => makeCollectionItem(i, 'mom')),
      },
    },
    {
      id: 'grid-9',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Value Packs', products: [32, 33, 34, 35].map(makeProduct) },
    },
    {
      id: 'collection-9',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Trending Now',
        items: [0, 1, 2, 3, 4, 5, 6].map((i) => makeCollectionItem(i, 'trend')),
      },
    },
    {
      id: 'grid-10',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Last Minute Buys', products: [36, 37, 38, 39].map(makeProduct) },
    },
    {
      id: 'collection-10',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Flash Deals',
        items: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => makeCollectionItem(i, 'flash')),
      },
    },
    // Resilience test — unknown type should be dropped quietly
    {
      id: 'unknown-1',
      type: 'NEW_COMPONENT_V2',
      data: { foo: 'bar' },
    },
    {
      id: 'grid-11',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'More for Kids', products: [40, 41, 42, 43].map(makeProduct) },
    },
    {
      id: 'collection-11',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Breakfast Club',
        items: [0, 1, 2, 3, 4, 5].map((i) => makeCollectionItem(i, 'breakfast')),
      },
    },
    {
      id: 'grid-12',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Cleaning Supplies', products: [44, 45, 46, 47].map(makeProduct) },
    },
    {
      id: 'collection-12',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Evening Snacks',
        items: [0, 1, 2, 3, 4, 5].map((i) => makeCollectionItem(i, 'evening')),
      },
    },
    {
      id: 'grid-13',
      type: 'PRODUCT_GRID_2X2',
      data: { title: 'Baby Food', products: [48, 49, 50, 51].map(makeProduct) },
    },
    {
      id: 'collection-13',
      type: 'DYNAMIC_COLLECTION',
      data: {
        title: 'Monsoon Ready',
        items: [0, 1, 2, 3, 4, 5, 6].map((i) => makeCollectionItem(i, 'monsoon')),
      },
    },
  ];

  return {
    version: '1.0.0',
    theme: {
      primary: '#0C831F',
      secondary: '#1A1A1A',
      background: '#F7F8FA',
      surface: '#FFFFFF',
      text: '#1A1A1A',
      accent: '#FFC107',
    },
    blocks,
    meta: {},
  };
}
