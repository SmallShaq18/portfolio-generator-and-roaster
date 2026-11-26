// frontend/src/utils/storage.ts
/* eslint-disable @typescript-eslint/no-explicit-any */

import { defaultAppState } from '../types/portfolio';
import type { AppState } from '../types/portfolio';

const STORAGE_KEY = 'portfolio_app_state';

export const loadState = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultAppState;

    const parsed = JSON.parse(stored);
    // Merge with defaults to handle version updates
    return {
      ...defaultAppState,
      ...parsed,
      data: { ...defaultAppState.data, ...parsed.data }
    };
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
    return defaultAppState;
  }
};

export const saveState = (state: AppState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
};

// Debounce utility for performance
export const debounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};
