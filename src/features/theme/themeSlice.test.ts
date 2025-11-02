import { describe, it, expect } from 'vitest';
import themeReducer, { toggleTheme, setTheme } from './themeSlice';

describe('theme slice', () => {
  it('should return the initial state', () => {
    expect(themeReducer(undefined, { type: 'unknown' })).toEqual({
      mode: 'light',
    });
  });

  it('should handle toggleTheme from light to dark', () => {
    const previousState = { mode: 'light' as const };
    const newState = themeReducer(previousState, toggleTheme());
    expect(newState.mode).toEqual('dark');
  });

  it('should handle toggleTheme from dark to light', () => {
    const previousState = { mode: 'dark' as const };
    const newState = themeReducer(previousState, toggleTheme());    
    expect(newState.mode).toEqual('light');
  });

  it('should handle setTheme to a specific mode', () => {
    const previousState = { mode: 'light' as const };
    const newState = themeReducer(previousState, setTheme('dark'));
    expect(newState.mode).toEqual('dark');
  });
});