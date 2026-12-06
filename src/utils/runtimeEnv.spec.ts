import { describe, expect, it } from 'vitest';
import { runtimeEnvUrl } from './runtimeEnv';

describe('runtimeEnvUrl', () => {
  it('treats an unreplaced Docker placeholder as unset', () => {
    expect(runtimeEnvUrl('VITE_WS_URL_PLACEHOLDER')).toBe('');
  });

  it('treats empty values as unset', () => {
    expect(runtimeEnvUrl(undefined)).toBe('');
    expect(runtimeEnvUrl('  ')).toBe('');
  });

  it('keeps a real URL', () => {
    expect(runtimeEnvUrl(' https://crm.example.com ')).toBe('https://crm.example.com');
  });
});
