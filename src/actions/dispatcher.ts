import { Alert } from 'react-native';
import type { Action } from '../types';
import { useCartStore } from '../store/cartStore';

function handleAddToCart(payload: { id: string; qty?: number }) {
  useCartStore.getState().add(payload.id, payload.qty ?? 1);
}

function handleRemoveFromCart(payload: { id: string; qty?: number }) {
  useCartStore.getState().remove(payload.id, payload.qty ?? 1);
}

function handleDeepLink(payload: { url: string }) {
  // In prod this would route via navigation — for demo we just log
  if (__DEV__) {
    console.log('[Action] DEEP_LINK →', payload.url);
  }
}

function handleMysteryCoupon(payload: { code: string }) {
  Alert.alert('Mystery Gift Applied!', `Coupon ${payload.code} unlocked 🎁`);
}

function handleEventBooking(payload: { eventId: string }) {
  Alert.alert('Booking', `Reserved slot for event ${payload.eventId}`);
}

const handlers: Record<string, (payload: never) => void> = {
  ADD_TO_CART: handleAddToCart as (p: never) => void,
  REMOVE_FROM_CART: handleRemoveFromCart as (p: never) => void,
  DEEP_LINK: handleDeepLink as (p: never) => void,
  APPLY_MYSTERY_GIFT_COUPON: handleMysteryCoupon as (p: never) => void,
  OPEN_EVENT_BOOKING: handleEventBooking as (p: never) => void,
};

// Central coordinator — layout blocks stay dumb and just call this
export function handleAction(action: Action | undefined) {
  if (!action?.type) return;

  const handler = handlers[action.type];
  if (handler) {
    handler(action.payload as never);
    return;
  }

  if (__DEV__) {
    console.warn('[Action] Unhandled action type:', action.type);
  }
}
