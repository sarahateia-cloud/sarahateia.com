export const PHONE_DISPLAY = "(972) 482-9526";
export const PHONE_HREF = "tel:+19724829526";
// Free 15-minute consultation on Calendly. No longer linked from the site (12/2026): new
// inquiries use the request form so they all land in one sheet. Kept for reference.
export const BOOKING_URL = "https://calendly.com/attya-llc/consultation";

// Shown under the free-call buttons. New inquiries go through the request form, not Calendly.
export const CONSULT_HOURS =
  "Send a quick request and I'll reach out to set a time. You can also text (972) 482-9526.";

// 50-minute existing-client session on Calendly. Change days and hours in Calendly, not here.
// Empty string shows "Text to book" instead.
export const SESSION_BOOKING_URL = "https://calendly.com/attya-llc/existing-client-session-50-min";
// Set to true once Calendly collects the $100 by Stripe at booking (needs a paid Calendly plan).
// While false, the booking box points clients to the Stripe payment links on the same page.
export const SESSION_PAYMENT_AT_BOOKING = false;
// Session availability, one line per day or range, e.g. "Thursday: 10 a.m. to 6 p.m.".
// Leave empty to hide the hours list.
export const SESSION_HOURS: string[] = [];

const SMS_NUMBER = "+19724829526";
// Pre-filled text message for booking. No health details, just a day and time.
export const SESSION_SMS_HREF = `sms:${SMS_NUMBER}?&body=${encodeURIComponent(
  "Hi Sarah, I'd like to book a session. Day: ___ Time: ___",
)}`;
