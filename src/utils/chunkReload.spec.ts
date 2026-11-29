import { describe, expect, it } from 'vitest';
import { shouldReloadForChunkError } from './chunkReload';

const memoryStorage = () => {
  const data = new Map<string, string>();
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
};

describe('shouldReloadForChunkError', () => {
  it('reloads on the first chunk failure', () => {
    expect(shouldReloadForChunkError(1_000_000, memoryStorage())).toBe(true);
  });

  it('does not loop when the chunk fails again right after the reload', () => {
    const storage = memoryStorage();
    shouldReloadForChunkError(1_000_000, storage);
    expect(shouldReloadForChunkError(1_010_000, storage)).toBe(false);
  });

  it('reloads again after the window', () => {
    const storage = memoryStorage();
    shouldReloadForChunkError(1_000_000, storage);
    expect(shouldReloadForChunkError(1_100_000, storage)).toBe(true);
  });
});
