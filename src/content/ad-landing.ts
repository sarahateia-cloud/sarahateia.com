// Short pages that Facebook and Instagram ads link to (/start/...). Each one repeats its ad's
// message, keeps one clear next step (the free call), and links to the full page for detail.
// All wording is taken from existing, approved site copy (pages.ts, walk-and-talk.ts, the home
// page). Don't add new claims here: change the source page first, then copy it over.
// These pages are noindex and stay out of the sitemap, so they never compete with the full pages.

export type AdLandingPage = {
  path: string;
  /** Page shown under "Read the full page" and used for the share image. */
  fullPage: { href: string; label: string };
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  points: string[];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  feeNote: string;
  fitHeading: string;
  fit: string;
};

const FEES =
  "Counseling is $100 per session, or 6 sessions for $540 and 8 sessions for $640 as packages, with a sliding scale available based on household income. I’m self-pay only and don’t bill insurance.";

export const AD_LANDING_PAGES: AdLandingPage[] = [
  {
    path: "start/walk-and-talk",
    fullPage: { href: "/walk-and-talk-therapy-dallas/", label: "Walk and talk therapy in Dallas" },
    title: "Walk and Talk Therapy in Irving & Dallas",
    description:
      "Counseling outdoors instead of an office, usually on a trail in Irving. $100 per session, self-pay. Start with a free 15-minute call.",
    eyebrow: "Walk and talk therapy",
    heading: "Counseling outdoors, instead of an office.",
    intro:
      "Walk and talk therapy is counseling held outdoors instead of in an office: we walk side by side at an easy pace, or sit if that feels better. All my in-person sessions happen this way, usually on a trail in Irving or another quiet park we choose together.",
    points: [
      "You don’t need to be fit or sporty to try it. The pace is gentle, and we can sit the whole time.",
      "Irving is a central meeting point for Dallas and nearby cities, including Las Colinas, Coppell, Grand Prairie and Farmers Branch.",
      "Sessions in English or Arabic.",
      "When it’s too hot, cold or stormy to meet comfortably, we move that session online instead of canceling it.",
    ],
    stepsHeading: "How it works",
    steps: [
      {
        title: "A free 15-minute call",
        body: "We talk by phone about what you’re looking for and whether walking outdoors suits you. If it does, you’ll get a short outdoor-session consent form covering privacy, weather and safety to review and sign before we meet.",
      },
      {
        title: "Meet at a quiet park",
        body: "We meet at an agreed spot in a quiet park we choose together, usually in Irving, a central meeting point for Dallas and nearby cities.",
      },
      {
        title: "Walk, talk, or sit",
        body: "We walk side by side at whatever pace feels right, or settle on a bench. You set the pace, we can stop anytime, and the session is the same counseling you’d have indoors, in English or Arabic.",
      },
    ],
    feeNote: FEES,
    fitHeading: "When might online therapy be a better fit?",
    fit: "Online therapy may be a better fit if being in a public place would make it hard to talk openly, or if getting to a park is difficult. Telehealth is available anywhere in Texas, and we can talk through which setting suits you during your free consultation.",
  },
  {
    path: "start/online-texas",
    fullPage: { href: "/telehealth-counseling-texas/", label: "Online therapy in Texas" },
    title: "Online Therapy Anywhere in Texas",
    description:
      "Counseling by video for anyone in Texas, in English or Arabic. $100 per session, self-pay. Start with a free 15-minute call.",
    eyebrow: "Online therapy",
    heading: "Online therapy anywhere in Texas.",
    intro:
      "I offer online therapy by video to anyone who is physically located in Texas during each session. That includes Dallas–Fort Worth, Houston, Austin, San Antonio, the Rio Grande Valley, and El Paso, with sessions in English or Arabic.",
    points: [
      "Stress and overthinking",
      "Low mood",
      "Focus and keeping up with daily life",
      "Big life changes, like school, work, and moving out",
      "Burnout, relationship patterns, and self-esteem",
    ],
    stepsHeading: "How online sessions work",
    steps: [
      {
        title: "A free 15-minute call",
        body: "We talk about what you’re looking for and whether we’re a good fit. No commitment.",
      },
      {
        title: "Join from a private place",
        body: "Online therapy sessions happen by video at a time we set together, and you join from a private place in Texas.",
      },
      {
        title: "No commute",
        body: "Many people find video sessions easier to keep up week to week, because there’s no commute.",
      },
    ],
    feeNote: FEES,
    fitHeading: "Does online therapy work as well as in-person therapy?",
    fit: "A 2021 meta-analysis that included 47 studies comparing video therapy with other conditions found the difference between video and in-person therapy was negligible ([Fernandez et al., 2021](https://doi.org/10.1002/cpp.2594)). Fit still matters more than format. If video ever feels like it isn’t working for you, we talk about it and adjust.",
  },
  {
    path: "start/private-counseling",
    fullPage: { href: "/affordable-therapy-dallas/", label: "Fees and self-pay counseling" },
    title: "Private-Pay Counseling in Dallas & Texas",
    description:
      "Self-pay counseling: no insurance claim, no diagnosis needed to begin. Outdoors in Dallas–Fort Worth or by video anywhere in Texas.",
    eyebrow: "Private-pay counseling",
    heading: "Counseling on your terms, with nothing sent to insurance.",
    intro:
      "Paying for therapy out of pocket means nothing is sent to an insurance company, and you and your counselor decide together how often to meet. I offer in-person walk and talk counseling outdoors across Dallas–Fort Worth and telehealth anywhere in Texas.",
    points: [
      "No insurance company receives a claim or diagnosis.",
      "You don’t need a diagnosis or a referral to start.",
      "Self-pay therapy is confidential within the limits of the law, the same as any counseling.",
      "Outdoors in a Dallas–Fort Worth park or by telehealth anywhere in Texas, in English or Arabic.",
    ],
    stepsHeading: "How to start",
    steps: [
      {
        title: "A free 15-minute call",
        body: "We talk about what you’re looking for and whether we’re a good fit. No commitment.",
      },
      {
        title: "Choose your setting",
        body: "Walk side by side on a quiet trail, usually in Irving, or meet by video from a private place anywhere in Texas.",
      },
      {
        title: "Set your rhythm",
        body: "You and your counselor decide together how often to meet.",
      },
    ],
    feeNote: FEES,
    fitHeading: "Can I use an HSA or FSA?",
    fit: "If your health plan includes a health savings or flexible spending account, check with your plan administrator about whether counseling qualifies.",
  },
];
