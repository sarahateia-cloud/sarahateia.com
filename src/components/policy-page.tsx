import { useEffect, type ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export type PolicySection = { heading: string; body: ReactNode };

/** A plain text page for the website privacy policy and terms of use. */
export function PolicyPage({
  docTitle,
  eyebrow,
  heading,
  updated,
  intro,
  sections,
}: {
  docTitle: string;
  eyebrow: string;
  heading: string;
  updated: string;
  intro: ReactNode;
  sections: PolicySection[];
}) {
  useEffect(() => {
    document.title = docTitle;
  }, [docTitle]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-44 max-[340px]:pt-48 pb-24 sm:pt-40">
        <p className="text-sm font-semibold text-clay">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {updated}</p>
        <div className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</div>
        {sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="font-serif text-2xl text-foreground sm:text-3xl">{s.heading}</h2>
            <div className="policy-body mt-4 space-y-4 leading-relaxed text-muted-foreground">
              {s.body}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}

/** An underlined in-text link that matches the rest of the site. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-foreground underline underline-offset-4 hover:text-cta">
      {children}
    </a>
  );
}
