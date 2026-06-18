import type { ComponentType } from 'react';
import type { BlockComponentProps } from '../types';

export type { BlockComponentProps };

export type BlockComponent = ComponentType<BlockComponentProps>;

const registry = new Map<string, BlockComponent>();

export function registerBlock(type: string, component: BlockComponent) {
  registry.set(type, component);
}

// Unknown types return null — feed keeps scrolling, prod stays stable
export function resolveBlock(type: string): BlockComponent | null {
  return registry.get(type) ?? null;
}

export function getRegisteredTypes(): string[] {
  return Array.from(registry.keys());
}
