export const PHONE_DISPLAY = "(972) 482-9526";
export const PHONE_HREF = "tel:+19724829526";
// New people don't pick a time online. Every "Request a Free Call" button opens the call-request
// form, which lands in Sarah's Call Requests sheet, and she reaches out to set up the call.
// Shown under the free-call buttons.
export const CONSULT_HOURS =
  "Leave a way to reach you and I’ll get back to you for a free 15-minute consultation.";

// Online booking link for existing clients' 50-minute sessions. Empty string shows
// "Text to book" instead (current setting: Sarah books sessions herself).
export const SESSION_BOOKING_URL = "";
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
