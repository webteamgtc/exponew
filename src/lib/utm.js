/** Standard UTM query keys captured on landing and sent with expo registration. */
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

const STORAGE_KEY = 'expo_utm_v1';
const MAX_LEN = 200;

export function utmFromSearchParams(params) {
  const out = {};
  if (!params) return out;
  for (const key of UTM_KEYS) {
    const v = String(params.get(key) ?? '').trim().slice(0, MAX_LEN);
    if (v) out[key] = v;
  }
  return out;
}

/** Read ?utm_* from the URL; when present, persist for the rest of the session (e.g. locale switch). */
export function captureUtmFromUrl() {
  if (typeof window === 'undefined') return {};
  const fromUrl = utmFromSearchParams(new URLSearchParams(window.location.search));
  if (Object.keys(fromUrl).length) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
    } catch {
      /* ignore */
    }
    return fromUrl;
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}