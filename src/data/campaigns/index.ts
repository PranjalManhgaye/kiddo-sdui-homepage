import type { CampaignId, CampaignProfile } from '../../types';
import { pexelsUrl, SUMMER_BEACH_OVERLAY_WEBP } from '../imageUrls';
const LOTTIE_CONFETTI =
  'https://assets2.lottiefiles.com/packages/lf20_u4yrau.json';
const LOTTIE_FALLING =
  'https://assets9.lottiefiles.com/packages/lf20_jcikwtux.json';

export const campaignProfiles: Record<CampaignId, CampaignProfile> = {
  back_to_school: {
    id: 'back_to_school',
    name: 'Back to School Mega-Sale',
    theme: {
      primary: '#1E56FF',
      secondary: '#FFD60A',
      background: '#FFFBEB',
      surface: '#FFFFFF',
      text: '#1A1A2E',
      accent: '#FFD60A',
      campaignId: 'back_to_school',
    },
    overlay: {
      type: 'FULL_SCREEN_OVERLAY',
      animation_url: LOTTIE_FALLING,
      format: 'lottie',
      placement: 'top',
      opacity: 0.18,
    },
    extraBlocks: [
      {
        id: 'campaign-lunchbox-row',
        type: 'LUNCHBOX_ROW',
        data: {
          title: 'Lunchboxes & Bags',
          items: [
            {
              id: 'lunch-1',
              name: 'Insulated Lunch Box',
              price: 299,
              mrp: 499,
              imageUrl: pexelsUrl(6209519),
              badge: 'SALE',
              action: { type: 'ADD_TO_CART', payload: { id: 'lunch-1' } },
            },
            {
              id: 'lunch-2',
              name: 'Kids Backpack Blue',
              price: 449,
              mrp: 699,
              imageUrl: pexelsUrl(6153354),
              action: { type: 'ADD_TO_CART', payload: { id: 'lunch-2' } },
            },
            {
              id: 'lunch-3',
              name: 'Steel Tiffin Set',
              price: 349,
              mrp: 550,
              imageUrl: pexelsUrl(6209519, 300, 300),
              action: { type: 'ADD_TO_CART', payload: { id: 'lunch-3' } },
            },
            {
              id: 'lunch-4',
              name: 'Cartoon Water Bottle',
              price: 199,
              mrp: 299,
              imageUrl: pexelsUrl(8068076, 300, 300),
              action: { type: 'ADD_TO_CART', payload: { id: 'lunch-4' } },
            },
            {
              id: 'lunch-5',
              name: 'Pencil Case Premium',
              price: 149,
              mrp: 249,
              imageUrl: pexelsUrl(3568520, 300, 300),
              action: { type: 'ADD_TO_CART', payload: { id: 'lunch-5' } },
            },
          ],
        },
      },
    ],
    assets: { heroAccent: '#FFD60A', confetti: false },
  },

  summer_playhouse: {
    id: 'summer_playhouse',
    name: 'Summer Playhouse Festival',
    theme: {
      primary: '#0A7EA4',
      secondary: '#48CAE4',
      background: '#F4FAFC',
      surface: '#FFFFFF',
      text: '#023047',
      accent: '#FFB703',
      campaignId: 'summer_playhouse',
    },
    overlay: {
      type: 'FULL_SCREEN_OVERLAY',
      animation_url: SUMMER_BEACH_OVERLAY_WEBP,
      format: 'webp',
      placement: 'full',
      opacity: 0.14,
    },
    extraBlocks: [
      {
        id: 'campaign-petting-zoo',
        type: 'EVENT_BOOKING_ROW',
        data: {
          title: 'Petting Zoo Tickets',
          events: [
            {
              id: 'zoo-1',
              name: 'Morning Petting Session',
              price: 299,
              imageUrl: pexelsUrl(7282332, 300, 200),
              slots: '9 AM – 12 PM',
              action: { type: 'OPEN_EVENT_BOOKING', payload: { eventId: 'zoo-1' } },
            },
            {
              id: 'zoo-2',
              name: 'Afternoon Farm Fun',
              price: 349,
              imageUrl: pexelsUrl(5060974, 300, 200),
              slots: '2 PM – 5 PM',
              action: { type: 'OPEN_EVENT_BOOKING', payload: { eventId: 'zoo-2' } },
            },
            {
              id: 'zoo-3',
              name: 'Weekend Family Pass',
              price: 799,
              imageUrl: pexelsUrl(415829, 300, 200),
              slots: 'All Day',
              action: { type: 'OPEN_EVENT_BOOKING', payload: { eventId: 'zoo-3' } },
            },
          ],
        },
      },
    ],
    assets: { heroAccent: '#48CAE4' },
  },

  mystery_carnival: {
    id: 'mystery_carnival',
    name: 'Mystery Gift Carnival',
    theme: {
      primary: '#E63946',
      secondary: '#9D0208',
      background: '#FFF0F0',
      surface: '#FFFFFF',
      text: '#1A1A1A',
      accent: '#FFD700',
      campaignId: 'mystery_carnival',
    },
    overlay: {
      type: 'FULL_SCREEN_OVERLAY',
      animation_url: LOTTIE_CONFETTI,
      format: 'lottie',
      placement: 'full',
      opacity: 0.12,
    },
    extraBlocks: [
      {
        id: 'campaign-mystery-coupon',
        type: 'MYSTERY_COUPON_ROW',
        data: {
          title: 'Mystery Gift Unlocked!',
          couponCode: 'KIDDO50',
          description: 'Tap to reveal your carnival reward — up to ₹500 off',
          action: {
            type: 'APPLY_MYSTERY_GIFT_COUPON',
            payload: { code: 'KIDDO50' },
          },
        },
      },
    ],
    assets: { confetti: true },
  },
};

export const campaignList = Object.values(campaignProfiles);

// Default — no campaign skin, base theme only
export const defaultCampaignId: CampaignId | null = null;
