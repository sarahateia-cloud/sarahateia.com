# Climb log

One entry per run of `seo/CLIMB.md`, newest at the bottom. A page changed here isn't changed
again for 28 days.

## 2026-11-21: setup

- Ranking data: Semrush (us). sarahateia.com ranks for 2 keywords, both off page 1:
  "lpc certification texas" #59 and "what is an lpc associate" #92, both on
  `/resources/what-is-an-lpc-associate/`.
- Google Search Console: no export yet (`seo/data/gsc-queries.csv`).
- Health check: `npm run seo:audit` clean on 45 pages.
- Pages changed: none.

## 2026-11-21: keyword data and title fixes

- Ranking data: Semrush (us), still 2 keywords (#59, #92). Pages went live 2026-11-18 to 11-20,
  so most aren't indexed or measured yet.
- Saved volume and difficulty for 60 target searches in `seo/data/keywords-2026-11.csv`.
- Titles changed to match higher-volume phrasing: anxiety (therapy, 720/KD 9), telehealth
  (online therapy Texas, 590/KD 23; H1 too), outdoor (adds "Outdoor Therapy"), nervous system
  (regulation), Muslim faith article ("Muslim therapist", 390/KD 24).
- Don't change these five pages again before 2026-12-19.

## 2026-11-21: Semrush gap check and person-centered article

- Ranking data: Semrush (us), still 2 keywords (#59, #92). AI visibility (AIO) tracking isn't
  available on this Semrush plan.
- Checked volume and difficulty for 40 more searches (added to `seo/data/keywords-2026-11.csv`).
- New page: `/resources/what-is-person-centered-therapy/` ("what is person centered therapy",
  480/mo, KD 5). Linked from holistic counseling, what is holistic therapy and first session.
- Open gaps for later runs: "adhd burnout" (4,400, KD 14), "therapy for men" (880, KD 17),
  "life transitions counseling" (880, KD 17).

## 2026-11-22: spam backlinks and name search

- Semrush: 225 referring domains, all link-farm, casino, pharma or throwaway spam. All 225 in
  `seo/disavow.txt` (not in the site build); upload steps in `seo/DISAVOW.md`.
- Name search: About title now name-first ("Sarah Ateia, LPC Associate in Irving, TX | About"),
  About intro uses the full supervisor disclosure plus Irving, and names the "Sarah Ateia Khattab"
  alias. Person schema adds givenName/familyName, workLocation (Irving, Texas), knowsAbout and
  mainEntityOfPage → /about/.
- Don't change the About page again before 2026-12-20.

## 2026-11-24: AEO (AI answer engine) push

- New answer guides for open gaps: `/resources/adhd-burnout/` ("adhd burnout", 4,400, KD 14),
  `/resources/stress-management/` (Semrush AI topic "stress management in Dallas"; "stress
  counseling" 1,000, KD 28), `/resources/life-transitions-counseling/` (880, KD 17). Each has
  key takeaways, question-style headings, FAQ schema and sourced claims; 3–6 internal links in.
- Article/BlogPosting schema now lists every outside source as `citation`, and supports an
  `updated` date for `dateModified`.
- Build now writes `/llms-full.txt` (readable text of every listed page) and fails if
  `public/llms.txt` leaves out a listed page (it was missing `/blog/`).
- Monthly AI answer check: prompts and baseline in `seo/AEO.md`.

## 2026-11-27: keyword growth batch (8 guides)

- Semrush: 20 US keywords (Nov 26). API units are used up, so research used saved Semrush data and
  the free Local SEO tool. Target list: `seo/data/keywords-2026-11-27.md`.
- New guides: seasonal-depression, holiday-stress, high-functioning-anxiety,
  how-to-stop-overthinking, fear-of-public-speaking, therapy-for-men, online-therapy-cost,
  arabic-speaking-therapist-online. Sources: NIMH (SAD, GAD, social anxiety, men), NHS worry time,
  APA 2023 holiday survey, CMS No Surprises Act. Each gets 2–4 links in from existing pages.
- The Arabic guide has a one-sentence Arabic intro that Sarah should check.

## 2026-12-10: Search Console tune-up (pages already showing up)

- Search Console, last 28 days (to Dec 7): 46 clicks, 3.78K impressions, 594 queries, average
  position 32. Almost all clicks are name searches. Snapshot: `seo/data/gsc-2026-12-07.md`.
- Farmers Branch page shows at positions 5–15 for "sliding scale / affordable / online / depression
  counseling farmer's branch" (~400 impressions, 0 clicks). Title and description now lead with
  sliding scale; new sections on online counseling and the sliding scale; stress and seasonal
  depression linked.
- Holistic therapy guide (~700 impressions across "holistic therapy" variants, #40–55): added types
  and examples, holistic vs. traditional therapy, and 2 FAQs; title adds "Types & Examples".
- Person-centered guide (#60–78): added techniques, goals, accurate empathic understanding, vs. CBT,
  and 2 FAQs; title "Person-Centered Therapy: Techniques & Goals" (kept different from the H1).
- LPC Associate guide (LPC-A variants at #7–13): title and description now say LPC-A; FAQs on
  LPC-A, LPC-S and who can supervise an associate.
- Grounding guide: FAQ "What are the 5 grounding techniques?" (#91 for that query).

## 2026-12-12: Newest SEO/AEO changes (Oct–Dec 2026) checked

- Google renamed "preferred sources" to **favorites** (Dec 1). Footer deep link moved to
  `google.com/preferences/favorites?q=sarahateia.com`, text "Add this site to your Google favorites".
- Search Console's Generative AI report now has clicks, CTR and query groups; Bing has an AI
  Performance report. Both added to the monthly check in `seo/AEO.md`.
- Checked, nothing to do: generative AI controls (site wants inclusion, no nosnippet), back-button
  hijacking policy (analytics only uses replaceState to clean the address, no extra history
  entries), hyphenated URLs, schema.org 30.1 (nothing for counseling), Search profiles (need 10K
  followers), December 2026 core update (preannounced; no action).
