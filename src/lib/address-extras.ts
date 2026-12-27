import { captureReferralCode } from "./referral-code";

// Campaign tags that only say where a visit came from, never who it is. ChatGPT, Perplexity,
// Copilot and other AI tools add utm_source (e.g. "chatgpt.com") to links they give out, and
// their apps often send no referrer, so without these tags AI visits show up as "direct".
const SOURCE_TAGS = ["utm_source", "utm_medium", "utm_campaign"];
const SAFE_TAG_VALUE = /^[A-Za-z0-9._-]{1,64}$/;

/** "?" plus only the campaign tags above with short plain values, or "" when there are none. */
export function sourceTagsOnly(url: URL) {
  const kept = new URLSearchParams();
  for (const name of SOURCE_TAGS) {
    const value = url.searchParams.get(name);
    if (value && SAFE_TAG_VALUE.test(value)) kept.set(name, value);
  }
  const query = kept.toString();
  return query ? `?${query}` : "";
}

/**
 * Saves a ?ref= code, then takes everything after "?" off the address bar except the source
 * tags above. This has to happen before the router starts. Otherwise the router remembers the
 * old address and keeps putting it back, the visit-counting guard in analytics.tsx opens the
 * page fresh each time, and anyone who has accepted visit counting sees the page reload
 * forever. Facebook adds "?fbclid=" to every ad link, so every ad visit depends on this. The
 * source tags that stay are the ones the guard treats as safe, so they can't cause that loop.
 */
export function takeAddressExtras() {
  captureReferralCode();
  const here = new URL(window.location.href);
  const tags = sourceTagsOnly(here);
  if (here.search !== tags)
    window.history.replaceState(window.history.state, "", here.pathname + tags + here.hash);
}
