// Referral partner links, such as www.sarahateia.com/?ref=coppell-psychiatry.
// The code comes from the partner's practice name, never from anything about a client. It is
// kept in this browser tab only (sessionStorage, cleared when the tab closes), sent with a
// consultation request, and shown to Sarah in her "Call Requests" Sheet. Nothing reports back
// to partners.

const STORAGE_KEY = "sa_ref";
const CODE_PATTERN = /^[a-z0-9-]{2,40}$/;

export const SITE_ORIGIN = "https://www.sarahateia.com";

/** "Center for Integrative Psychiatry, PLLC" -> "center-for-integrative-psychiatry" */
export function makeReferralCode(name: string) {
  return (
    name
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      // Drop business suffixes so links stay short: "Smith Family Medicine, PLLC" -> "smith-family-medicine".
      .replace(/[,.]?\s+(pllc|llc|pa|p\.a\.|inc|md|pc|ltd)\.?\s*$/i, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
      .replace(/-+$/g, "")
  );
}

export function referralLink(code: string) {
  return `${SITE_ORIGIN}/?ref=${code}`;
}

/** Saves a valid ?ref= code from the address so it survives moving between pages. */
export function captureReferralCode() {
  try {
    const code = new URLSearchParams(window.location.search).get("ref")?.trim().toLowerCase();
    if (code && CODE_PATTERN.test(code)) sessionStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Storage can be blocked (private mode); the form still works without the code.
  }
}

export function getReferralCode() {
  try {
    const code = sessionStorage.getItem(STORAGE_KEY);
    return code && CODE_PATTERN.test(code) ? code : "";
  } catch {
    return "";
  }
}
