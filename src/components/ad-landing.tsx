import { ArrowRight, Check } from "lucide-react";
import { Inline } from "@/components/content-page";
import { BookingActions, StickyCallBar } from "@/components/ds/booking";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import type { AdLandingPage } from "@/content/ad-landing";
import sarahHeadshot from "@/assets/sarah-headshot.webp";
import sarahHeadshot128 from "@/assets/sarah-headshot-128.webp";

const H2 = "font-serif text-[1.75rem] leading-tight text-foreground sm:text-4xl";
const BODY = "text-base leading-relaxed text-muted-foreground";

/**
 * A short page for one ad: the ad's message, who Sarah is, how it works, fees, and the free call.
 * The free-call buttons appear three times so they are always within a thumb's reach on a phone.
 */
export function AdLandingView({ page }: { page: AdLandingPage }) {
  return (
    <div className="min-h-screen bg-background pb-24 text-foreground md:pb-0">
      <SiteHeader />
      <main id="main">
        <section id="top" className="mx-auto max-w-3xl px-6 pt-48 pb-12 max-[380px]:pt-52 sm:pt-40">
          <p className="text-sm font-semibold text-clay">{page.eyebrow}</p>
          <h1 className="mt-3 font-serif text-[2.4rem] leading-[1.08] text-foreground sm:text-6xl">
            {page.heading}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
          <div className="mt-6 flex items-center gap-4">
            <img
              src={sarahHeadshot128}
              srcSet={`${sarahHeadshot128} 128w, ${sarahHeadshot} 400w`}
              sizes="56px"
              width={400}
              height={400}
              alt="Sarah Ateia Khattab smiling"
              className="aspect-square w-14 flex-shrink-0 rounded-full border-2 border-border object-cover object-top"
            />
            <p className="text-sm leading-relaxed text-foreground">
              Sarah Ateia Khattab, LPC Associate,{" "}
              <span className="text-muted-foreground">supervised by Don Zablosky, LPC-S</span>
            </p>
          </div>
          <BookingActions className="mt-8" />
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-12">
          <ul className="ds-card space-y-3 p-6">
            {page.points.map((point) => (
              <li key={point} className={`flex gap-3 ${BODY}`}>
                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-taupe" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border/60 bg-secondary/50 py-14">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className={H2}>{page.stepsHeading}</h2>
            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {page.steps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cta font-serif text-lg text-cta-foreground"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-14">
          <h2 className={H2}>Fees</h2>
          <p className={`mt-4 ${BODY}`}>{page.feeNote}</p>
          <h2 className={`mt-12 ${H2}`}>{page.fitHeading}</h2>
          <p className={`mt-4 ${BODY}`}>
            <Inline text={page.fit} />
          </p>
          <a
            href={page.fullPage.href}
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-foreground underline underline-offset-4 hover:text-primary-foreground"
          >
            Read more: {page.fullPage.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </section>

        <section
          id="consult"
          className="border-t border-border/60 bg-secondary/50 py-14 text-center"
        >
          <div className="mx-auto max-w-2xl px-6">
            <h2 className={H2}>Start with a free 15-minute call.</h2>
            <p className={`mt-4 ${BODY}`}>
              We talk about what you’re looking for and whether we’re a good fit. No commitment.
            </p>
            <BookingActions center className="mt-8" />
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              This practice isn’t a crisis service. If you’re in crisis, call or text 988 (Suicide
              &amp; Crisis Lifeline) or go to your nearest emergency room. See{" "}
              <a href="/crisis/" className="underline underline-offset-4 hover:text-foreground">
                crisis resources
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <StickyCallBar />
    </div>
  );
}
