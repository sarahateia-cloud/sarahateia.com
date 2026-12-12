// Kept apart from pages.ts so the header and footer don't pull in every page's text.
/** The services, grouped for the header menu. Focus and attention struggles and trauma are the core focus areas, so they come first. */
export const SERVICE_GROUPS = [
  {
    label: "Core focus",
    items: [
      { label: "Focus and attention", href: "/adhd-therapy/" },
      { label: "Trauma counseling", href: "/trauma-therapy-dallas/" },
    ],
  },
  {
    label: "Also helping with",
    items: [
      { label: "Anxiety therapy", href: "/anxiety-therapy-dallas/" },
      { label: "Feeling down or stuck", href: "/depression-counseling-dallas/" },
      { label: "Chronic and autoimmune illness", href: "/chronic-illness-counseling/" },
      { label: "BPD and intense emotions", href: "/bpd-counseling/" },
      { label: "Narcissistic abuse recovery", href: "/narcissistic-abuse-recovery/" },
      { label: "Young adults", href: "/young-adult-counseling/" },
      { label: "Holistic counseling", href: "/holistic-counseling/" },
    ],
  },
  {
    label: "Ways to meet",
    items: [
      { label: "Walk and talk therapy", href: "/walk-and-talk-therapy-dallas/" },
      { label: "Online therapy in Texas", href: "/telehealth-counseling-texas/" },
      { label: "Counseling in Arabic", href: "/arabic-counseling/" },
      { label: "Affordable therapy", href: "/affordable-therapy-dallas/" },
    ],
  },
];

/** Every service in one list, linked from the home page and every footer. */
export const SERVICES = SERVICE_GROUPS.flatMap((group) => group.items);

/** Helpful reading, linked from every footer so no guide depends on a single link. */
export const FOOTER_RESOURCES = [
  { label: "About Sarah", href: "/about/" },
  { label: "Existing clients: book a session", href: "/#book-session" },
  { label: "Resources", href: "/resources/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Blog", href: "/blog/" },
  { label: "What is an LPC Associate?", href: "/resources/what-is-an-lpc-associate/" },
  { label: "Therapy cost without insurance", href: "/resources/therapy-cost-without-insurance/" },
  { label: "What is holistic therapy?", href: "/resources/what-is-holistic-therapy/" },
  { label: "For referring professionals", href: "/referral-partners/" },
  { label: "Workshops & speaking", href: "/mental-health-workshops-dallas/" },
  { label: "Glossary", href: "/glossary/" },
  { label: "Self-reflection", href: "/resources/self-reflection/" },
  { label: "Screening tools", href: "/screening-tools/" },
  { label: "Calming tools", href: "/tools/" },
  { label: "Self-care toolkit", href: "/self-care-toolkit/" },
];

/** The cities served in person, plus statewide telehealth. Linked from every footer. */
export const FOOTER_AREAS = [
  { label: "Irving", href: "/counseling-irving-tx/" },
  { label: "Dallas", href: "/counseling-dallas-tx/" },
  { label: "Las Colinas", href: "/counseling-las-colinas-tx/" },
  { label: "Coppell", href: "/counseling-coppell-tx/" },
  { label: "Grand Prairie", href: "/counseling-grand-prairie-tx/" },
  { label: "Farmers Branch", href: "/counseling-farmers-branch-tx/" },
  { label: "Telehealth in Texas", href: "/telehealth-counseling-texas/" },
];

/** Blog cards for the home page. Kept here, not in pages.ts, so the home page stays light. */
export const BLOG_CARDS = [
  {
    eyebrow: "Genes and mental health",
    title: "Can Your Genes Affect Your Mental Health? What COMT and MTHFR Can (and Can’t) Tell You",
    href: "/blog/genes-and-mental-health/",
  },
  {
    eyebrow: "Genes and anxiety",
    title: "The COMT Gene and Anxiety: Are You a “Warrior” or a “Worrier”?",
    href: "/blog/comt-gene-anxiety/",
  },
];
