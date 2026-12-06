import { describe, expect, it } from 'vitest';
import { WA_EMBEDDED_SIGNUP_EXTRAS, isFacebookOrigin } from './embeddedSignup';

describe('WA_EMBEDDED_SIGNUP_EXTRAS', () => {
  it('asks for v4 coexistence without pinning a retired version', () => {
    expect(WA_EMBEDDED_SIGNUP_EXTRAS).toEqual({
      setup: {},
      featureType: 'whatsapp_business_app_onboarding',
      sessionInfoVersion: '3',
    });
    expect(WA_EMBEDDED_SIGNUP_EXTRAS).not.toHaveProperty('version');
  });
});

describe('isFacebookOrigin', () => {
  it.each(['https://www.facebook.com', 'https://web.facebook.com', 'https://business.facebook.com'])(
    'accepts %s',
    origin => expect(isFacebookOrigin(origin)).toBe(true),
  );

  it.each([
    'http://www.facebook.com',
    'https://evilfacebook.com',
    'https://facebook.com.evil.io',
    'https://apps.facebook.com',
    'https://evocrm.sistemabritto.com.br',
    'null',
    '',
  ])('rejects %s', origin => expect(isFacebookOrigin(origin)).toBe(false));
});
