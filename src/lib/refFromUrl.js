import { EXPO } from '@/config/expo';

/** Partner / IB keys in the URL — when set to an allowed code, that code wins over URL-triggered refs. */
export const PARTNER_QUERY_KEYS = ['code', 'ref', 'partner_id', 'partner_code', 'ib'];

/** Query keys that do not count as “campaign / tracking” params for URL-triggered refs. */
export const REF_URL_IGNORED_KEYS = new Set([...PARTNER_QUERY_KEYS, 'deep_link_value']);

/**
 * @returns {{ invite: string, lock: boolean, pickerOptions: { key: string, code: string }[] }}
 */
export function resolveRefFromUrl(searchParams) {
  const q = searchParams instanceof URLSearchParams ? searchParams : new URLSearchParams(String(searchParams ?? ''));
  const allowed = new Set(allowedRefCodeList());
  const basePicker = [...(EXPO.refCodes ?? [])];

  for (const key of PARTNER_QUERY_KEYS) {
    const partner = q.get(key)?.trim();
    if (partner && allowed.has(partner)) {
      const lock = key === 'code' || key === 'ref';
      return { invite: partner, lock, pickerOptions: withExtraRef(basePicker, findRefEntry(partner)) };
    }
  }

  for (const rule of EXPO.refCodesFromUrl ?? []) {
    if (!ruleMatches(q, rule)) continue;
    const entry = { key: rule.key, code: rule.code };
    return {
      invite: rule.code,
      lock: rule.lock !== false,
      pickerOptions: withExtraRef(basePicker, entry)
    };
  }

  return { invite: '', lock: false, pickerOptions: basePicker };
}

function ruleMatches(q, rule) {
  if (rule.whenAnyQuery) {
    for (const [k] of q) {
      if (!REF_URL_IGNORED_KEYS.has(k)) return true;
    }
    return false;
  }
  if (rule.param) return q.has(rule.param);
  if (Array.isArray(rule.whenQueryKeys)) return rule.whenQueryKeys.some((k) => q.has(k));
  return false;
}

function findRefEntry(code) {
  const all = [...(EXPO.refCodes ?? []), ...(EXPO.refCodesFromUrl ?? [])];
  return all.find((r) => r.code === code);
}

function withExtraRef(base, extra) {
  if (!extra) return base;
  if (base.some((r) => r.code === extra.code)) return base;
  return [...base, extra];
}

export function allowedRefCodeList() {
  const codes = [];
  for (const r of EXPO.refCodes ?? []) codes.push(r.code);
  for (const r of EXPO.refCodesFromUrl ?? []) codes.push(r.code);
  return [...new Set(codes)];
}