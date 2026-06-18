import React, { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  blockId: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// One bad block shouldn't take down the whole feed
export class BlockErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (__DEV__) {
      console.warn(`[BlockError] ${this.props.blockId}:`, error.message, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
