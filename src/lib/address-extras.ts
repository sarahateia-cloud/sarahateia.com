import { captureReferralCode } from "./referral-code";

/**
 * Saves a ?ref= code, then takes everything after "?" off the address bar. This has to happen
 * before the router starts. Otherwise the router remembers the old address and keeps putting it
 * back, the visit-counting guard in analytics.tsx opens the page fresh each time, and anyone who
 * has accepted visit counting sees the page reload forever. Facebook adds "?fbclid=" to every ad
 * link, so every ad visit depends on this. Nothing on the site reads the address extras later.
 */
export function takeAddressExtras() {
  captureReferralCode();
  const { search, pathname, hash } = window.location;
  if (search) window.history.replaceState(window.history.state, "", pathname + hash);
}
