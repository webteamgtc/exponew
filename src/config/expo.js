/**
 * Everything about the current expo in one place: change these for the next show. Page text is in messages/<lang>.json.
 *
 *   name, dates, venue  shown above the form (with Date / Venue labels from messages). name is also used in the page title
 *   city              short city for e-mails; welcome e-mail (no expo logo: it changes every show)
 *   booth          shown as "Visit us at Booth …" when set
 *   bonusOffer     false hides the $bonus hero card and bonus wording on the page and in e-mails
 *   bonus          the welcome bonus shown on the page, the button and in the e-mail (when bonusOffer is true)
 *   inviteCode     the invitation (IB / partner) code every account opened on this page is registered under.
 *   refCodes       default dropdown { key, code } — labels in messages/<lang>.json under form.refCodes.<key>.
 *   refCodesFromUrl  extra refs when the URL matches (e.g. HQ Office when ?utm_* is present); see src/lib/refFromUrl.js.
 *   forceInviteCode  true: the server always uses inviteCode (ignores the visitor's choice). false: the picked or typed code wins.
 */
export const EXPO = {
  name: 'Smart Vision Summit (Investment Expo) Egypt 2026',
  dates: '5–6 December 2026',
  venue: 'The Nile Ritz-Carlton, Cairo, Egypt',
  city: 'Cairo',
  booth: '',
  bonusOffer: true,
  bonus: 50,
  currency: 'USD',
  inviteCode: 'VsL5fGK2',
  /** When set, visitors pick a partner in the form instead of typing a code. */
  refCodes: [
    { key: 'saraRedjil', code: 'VsL5fGK2' },
    { key: 'nahlaMetwally', code: 'P2pRqhz6' }
  ],
  /** Shown and auto-selected when the landing URL has query params (UTM, ?hq, etc.), unless ?ref= / ?code= wins. */
  refCodesFromUrl: [
    { key: 'hqOffice', code: 'WKj24DGN', whenAnyQuery: true, lock: true }
  ],
  forceInviteCode: false,
  termsUrl: 'https://www.gtcfx.com/terms',
  bonusTermsUrl: 'https://www.gtcfx.com/terms',
  clientAgreementUrl: 'https://www.gtcfx.com/terms',
  /** where a new client logs in (same as the main site's PORTAL.login) */
  loginUrl: 'https://web.mygtc.app/user?redirect=%252Fdashboard',
  /**
   * "GTCFX: GTC GO" in the phone stores, shown on the thank-you panel after registering. Paste the real store links here;
   * while one is empty its button opens the GTC Go page on gtcfx.com in the visitor's language instead.
   */
  apps: { appStore: '', googlePlay: '' },
  /**
   * Fixed values sent with every registration (POST web.mygtc.app/api/pub/reg, see src/app/api/expo/register/route.js).
   * Leave a value empty when the CRM gave you none for this expo.
   */
  registration: {
    type: 0,
    activityCode: 'S2bugC',
    fromType: '',
    fromClientId: '',
    recommend: ''
  },
  /** shown in the welcome e-mail */
  supportEmail: 'support@gtcfx.com'
};

/** The main website: links in the sections brought over from it (Platforms, Regulation, Awards, FAQ) open there. */
export const MAIN_SITE = 'https://www.gtcfx.com';

export const hasBonusOffer = () => EXPO.bonusOffer !== false && Number(EXPO.bonus) > 0;

export const hasRefCodePicker = () => Array.isArray(EXPO.refCodes) && EXPO.refCodes.length > 0;

/** Ref codes the server will accept when the ref picker is enabled. */
export const allowedRefCodes = () => {
  if (!hasRefCodePicker()) return [];
  const codes = [...(EXPO.refCodes ?? []), ...(EXPO.refCodesFromUrl ?? [])].map((r) => r.code);
  return [...new Set(codes)];
};
