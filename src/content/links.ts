// The link-in-bio page (/links/) that TikTok, Instagram, Facebook and YouTube profiles point to.
// One booking card first, then short links to the full pages. Every line here is taken from
// existing, approved site copy: don't add new claims, services or prices here. Change the source
// page first, then copy the wording over. Not listed yet on purpose: the Plano office (the site
// still says "I don't see clients in an office"), corporate packages, pre-surgery consultations,
// Substack, a mailing list, and any product or affiliate links (no selling to clients).
// Noindex and kept out of the sitemap, so it never competes in search with the full pages.

export const LINKS_PAGE = {
  path: "links",
  title: "Sarah Ateia Khattab, LPC Associate | Links",
  description:
    "Book a free 15-minute call, or find walk and talk counseling in Dallas–Fort Worth, telehealth across Texas, Arabic counseling and workshops.",
};

export type BioLink = { href: string; title: string; body: string };

export const BIO_LINKS: BioLink[] = [
  {
    href: "/walk-and-talk-therapy-dallas/",
    title: "Walk and talk therapy in Irving & Dallas",
    body: "Counseling outdoors, instead of an office. You don’t need to be fit or sporty to try it.",
  },
  {
    href: "/telehealth-counseling-texas/",
    title: "Online counseling anywhere in Texas",
    body: "Secure video sessions from home, the office or your car.",
  },
  {
    href: "/arabic-counseling/",
    title: "Counseling in Arabic",
    body: "Sessions in Arabic, English, or both, with room for culture and family.",
  },
  {
    href: "/mental-health-workshops-dallas/",
    title: "Workshops & talks for your team",
    body: "Real conversations about stress, focus, faith and big life changes, in English or Arabic.",
  },
  {
    href: "/referral-partners/",
    title: "For doctors & referral partners",
    body: "How referrals work, and what I can and can’t do.",
  },
  {
    href: "/tools/",
    title: "Free calming tools",
    body: "Three small tools for a hard moment.",
  },
];

export type SocialLink = { href: string; label: string; handle: string };

export const SOCIAL_LINKS: SocialLink[] = [
  { href: "https://www.tiktok.com/@sarahabbiek", label: "TikTok", handle: "@sarahabbiek" },
  {
    href: "https://www.instagram.com/sarahhh___kayyy/",
    label: "Instagram",
    handle: "@sarahhh___kayyy",
  },
  {
    href: "https://www.facebook.com/profile.php?id=61596908581783",
    label: "Facebook",
    handle: "Sarah Ateia Khattab, LPC Associate",
  },
  { href: "https://www.youtube.com/@sarahateia", label: "YouTube", handle: "@sarahateia" },
];
