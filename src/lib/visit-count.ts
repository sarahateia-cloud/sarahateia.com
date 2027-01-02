// A simple, cookie-free page count through GoatCounter (goatcounter.com), so every visit is
// counted, not only the visitors who accept Google Analytics. It sends three things per page:
// the page address (no "?" or "#" part), which site or app linked here (its name only, on the
// first page of a visit), and nothing else. No cookie, nothing saved in the browser, no script
// from GoatCounter: the count is one small request to GoatCounter's documented /count endpoint.
//
// Never sent: private pages (same list as Google Analytics), anything typed, the full address of
// the site someone came from. Skipped entirely for browsers that send Global Privacy Control.
//
// Off until Sarah creates a free GoatCounter site and puts its code here (the part before
// ".goatcounter.com", for example "sarahateia"). The code is public, not a password.
export const GOATCOUNTER_CODE: string = "";

let firstHit = true;
let lastPath = "";

/** Where this visit came from: a campaign tag like utm_source=chatgpt.com, else the site name. */
function sourceOfVisit(): string {
  const tag = new URLSearchParams(window.location.search).get("utm_source");
  if (tag && /^[A-Za-z0-9._-]{1,64}$/.test(tag)) return tag;
  try {
    const from = new URL(document.referrer);
    if (from.origin !== window.location.origin) return from.hostname;
  } catch {
    // No referrer, or one that isn't a web address.
  }
  return "";
}

/** Counts one page view, unless counting is off, the page is private, or it was just counted. */
export function countVisit(path: string, isPrivatePath: (path: string) => boolean) {
  if (!GOATCOUNTER_CODE || typeof window === "undefined") return;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
  if (isPrivatePath(path) || path === lastPath) return;
  lastPath = path;

  const params = new URLSearchParams({ p: path, t: "", e: "false" });
  if (firstHit) {
    const source = sourceOfVisit();
    if (source) params.set("r", source);
    firstHit = false;
  }
  const url = `https://${GOATCOUNTER_CODE}.goatcounter.com/count?${params}`;
  if (!navigator.sendBeacon?.(url)) {
    // Older browsers: a plain image request. No cookies are sent with it.
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.src = url;
  }
}
