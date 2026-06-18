export type ActionType =
  | 'ADD_TO_CART'
  | 'REMOVE_FROM_CART'
  | 'DEEP_LINK'
  | 'APPLY_MYSTERY_GIFT_COUPON'
  | 'OPEN_EVENT_BOOKING';

export interface ActionPayloadMap {
  ADD_TO_CART: { id: string; qty?: number };
  REMOVE_FROM_CART: { id: string; qty?: number };
  DEEP_LINK: { url: string };
  APPLY_MYSTERY_GIFT_COUPON: { code: string };
  OPEN_EVENT_BOOKING: { eventId: string };
}

export interface Action<T extends ActionType = ActionType> {
  type: T;
  payload: ActionPayloadMap[T];
}
