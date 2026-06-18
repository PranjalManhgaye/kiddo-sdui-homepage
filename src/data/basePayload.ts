import type { HomepagePayload } from '../types';
import rawPayload from './homepage-payload.json';

// Client ingests the mock JSON payload at runtime — not hardcoded in components
export const basePayload = rawPayload as HomepagePayload;
