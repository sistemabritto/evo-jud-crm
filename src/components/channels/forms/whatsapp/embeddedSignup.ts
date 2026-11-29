// WhatsApp Embedded Signup v4 options shared by every FB.login call.
//
// Meta retired v2/v3 on 2026-10-15 and serves any request without a version
// (or with a retired one) as v4. The v4 version comes from the Facebook Login
// for Business configuration, so `version` is left out on purpose. Coexistence
// (connecting a number already on the WhatsApp Business app) on v4 needs
// `featureType` plus `sessionInfoVersion: '3'`, which keeps the session payload
// with `waba_id` / `phone_number_id` that the backend reads. v5 renames those
// fields (`messaging_account_ids`), so do not move to v5 without the backend.
// https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/version-4
export const WA_EMBEDDED_SIGNUP_EXTRAS = {
  setup: {},
  featureType: 'whatsapp_business_app_onboarding',
  sessionInfoVersion: '3',
} as const;

export const WA_COEXISTENCE_FINISH_EVENT = 'FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING';

// Meta posts the session from facebook.com subdomains (www, web, business...).
export const isFacebookOrigin = (origin: string): boolean => {
  try {
    const { protocol, hostname } = new URL(origin);
    return protocol === 'https:' && (hostname === 'facebook.com' || hostname.endsWith('.facebook.com'));
  } catch {
    return false;
  }
};

// provider_config flags that make the backend skip number registration and
// run the one-shot contacts/history sync (smb_app_data) that Meta only allows
// within 24 h of onboarding.
export const COEXISTENCE_PROVIDER_CONFIG = {
  is_business_app_onboarding: true,
  enable_sync_features: true,
  setup_actions: { enable_sync_features: true, register_phone_number: false },
} as const;
