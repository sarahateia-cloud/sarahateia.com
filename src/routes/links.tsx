import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Facebook,
  Instagram,
  MessageSquare,
  Phone,
  Youtube,
} from "lucide-react";
import { BookCallLink } from "@/components/ds/booking";
import { BUTTON } from "@/components/ds/buttons";
import { LogoMark } from "@/components/logo";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import { BIO_LINKS, LINKS_PAGE, SOCIAL_LINKS } from "@/content/links";
import sarahHeadshot from "@/assets/sarah-headshot.webp";
import sarahHeadshot128 from "@/assets/sarah-headshot-128.webp";

export const Route = createFileRoute("/links")({
  component: LinksPage,
});

/** TikTok's note mark. lucide has no TikTok icon, so it is drawn here at the same 24px size. */
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.7 5.7 0 0 0-.77-.05 5.69 5.69 0 1 0 5.69 5.69V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.25-1.48Z" />
    </svg>
  );
}

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  TikTok: TikTokIcon,
  Instagram,
  Facebook,
  YouTube: Youtube,
};

const SMS_HREF = PHONE_HREF.replace("tel:", "sms:");

/**
 * Link-in-bio page for Sarah's social profiles, modeled on a Linktree: photo and name, one
 * booking card, a short stack of links, then social icons. Kept deliberately light (no site
 * header, no animation) so it opens fast from an in-app browser on a phone.
 */
function LinksPage() {
  useEffect(() => {
    document.title = LINKS_PAGE.title;
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main id="main" className="mx-auto flex max-w-md flex-col items-center px-5 pt-10 pb-14">
        <a
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <LogoMark className="h-7 w-7" />
          sarahateia.com
        </a>

        <img
          src={sarahHeadshot}
          srcSet={`${sarahHeadshot128} 128w, ${sarahHeadshot} 400w`}
          sizes="112px"
          width={400}
          height={400}
          alt="Sarah Ateia Khattab smiling"
          className="mt-6 aspect-square w-28 rounded-full border-4 border-card object-cover object-top shadow-sm"
        />
        <h1 className="mt-5 text-center font-serif text-2xl leading-snug text-foreground">
          Sarah Ateia Khattab, LPC Associate
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Supervised by Don Zablosky, LPC-S
        </p>
        <p className="mt-4 text-center font-serif text-xl leading-snug text-foreground">
          Therapy under open sky, <em className="text-taupe">not</em> in an office.
        </p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold text-muted-foreground">
          {["Irving & DFW", "Telehealth across Texas", "English · العربية", "Adults 18+"].map(
            (tag) => (
              <li key={tag} className="rounded-full border border-border bg-card px-3 py-1">
                {tag}
              </li>
            ),
          )}
        </ul>

        <section
          aria-labelledby="book"
          className="mt-8 w-full rounded-3xl border border-border bg-card p-6 text-center shadow-[var(--edge-light)]"
        >
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-clay">
            <span className="h-1.5 w-1.5 rounded-full bg-cta" aria-hidden />
            Now accepting new clients
          </p>
          <h2 id="book" className="mt-2 font-serif text-2xl text-foreground">
            Free 15-minute call
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            A low-pressure way to see whether working together feels like a fit. Sessions are $100,
            self-pay, with a sliding scale based on household income.
          </p>
          <BookCallLink className={`${BUTTON.cta} mt-5 w-full`}>Book a Free Call</BookCallLink>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={PHONE_HREF} className={`${BUTTON.secondary} px-4`}>
              <Phone className="h-4 w-4" aria-hidden />
              Call
            </a>
            <a href={SMS_HREF} className={`${BUTTON.secondary} px-4`}>
              <MessageSquare className="h-4 w-4" aria-hidden />
              Text
            </a>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{PHONE_DISPLAY}</p>
        </section>

        <nav aria-label="Links" className="mt-6 w-full">
          <ul className="space-y-3">
            {BIO_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex min-h-16 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 transition-[border-color,transform] duration-200 hover:border-foreground active:scale-[0.98] motion-reduce:active:scale-100"
                >
                  <span className="flex-1">
                    <span className="block font-medium text-foreground">{link.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                      {link.body}
                    </span>
                  </span>
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-taupe" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="follow" className="mt-10 w-full text-center">
          <h2 id="follow" className="text-sm font-semibold text-muted-foreground">
            Follow along
          </h2>
          <ul className="mt-3 flex justify-center gap-3">
            {SOCIAL_LINKS.map(({ href, label, handle }) => {
              const Icon = ICONS[label];
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${label}: ${handle} (opens in a new tab)`}
                    title={`${label} ${handle}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <footer className="mt-10 w-full space-y-3 border-t border-border pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          <p>
            If you are in crisis, call or text{" "}
            <a href="tel:988" className="underline underline-offset-4 hover:text-foreground">
              988
            </a>{" "}
            (Suicide &amp; Crisis Lifeline) or call{" "}
            <a href="tel:911" className="underline underline-offset-4 hover:text-foreground">
              911
            </a>
            . This website is not for emergencies.{" "}
            <a href="/crisis/" className="underline underline-offset-4 hover:text-foreground">
              Find 24/7 help
            </a>
          </p>
          <p>
            Sarah Ateia Khattab, M.S., LPC Associate (Texas #104391), NCC, supervised by Don
            Zablosky, LPC-S.
          </p>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-1 font-medium text-foreground underline underline-offset-4"
          >
            Visit the full website
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </footer>
      </main>
    </div>
  );
}
