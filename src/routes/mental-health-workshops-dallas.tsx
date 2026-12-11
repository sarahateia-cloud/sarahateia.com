import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import sarahHeadshot from "@/assets/sarah-headshot.webp";
import { BUTTON } from "@/components/ds/buttons";
import {
  CALL_REQUEST_ENDPOINT,
  TURNSTILE_SITE_KEY,
  isValidEmail,
  loadTurnstile,
} from "@/lib/call-request";
import {
  LICENSE_VERIFY_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SiteFooter,
  SiteHeader,
} from "@/components/site-header";

export const Route = createFileRoute("/mental-health-workshops-dallas")({
  component: Workshops,
});

const H2 = "mt-14 font-serif text-2xl leading-snug text-foreground sm:text-3xl";
const P = "mt-4 text-base leading-relaxed text-muted-foreground";
const UL =
  "mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-taupe";
const A = "underline underline-offset-4 hover:text-foreground";

/**
 * Topics are written around everyday struggles people recognize, never diagnostic labels, and
 * describe what the talk covers rather than what attendees will "get" from it.
 */
const TOPICS = [
  {
    title: "Stress and burnout at work",
    hook: "For teams that are running on empty",
    body: "Dreading Sunday nights, a shorter fuse at home, sleep that doesn’t feel like rest. We look at how stress builds in the body, how to notice the early signs of overload, and simple grounding and boundary tools people can use between meetings.",
  },
  {
    title: "Faith and mental health",
    hook: "For mosques, Islamic centers, MSAs and Muslim women’s groups",
    body: "A shame-free conversation about stress, sadness and worry in Muslim families and communities. We talk about how faith and counseling can sit side by side, how to support a friend or relative who is struggling, and when it makes sense to reach out for help. Available in English or Arabic.",
  },
  {
    title: "The new-parent transition",
    hook: "For moms’ groups, birth centers and new-parent classes",
    body: "Broken sleep, a relationship that suddenly feels different, and the quiet question of “who am I now?” We cover what’s common in the first year, ways partners can share the load, and how to tell when it’s time to talk to someone.",
  },
  {
    title: "Focus, time and overwhelm",
    hook: "For students, young professionals and busy parents",
    body: "Forty tabs open, deadlines sneaking up, losing an hour without noticing. We go through practical strategies like timeboxing, body doubling and outside reminders, and talk about why willpower alone rarely fixes it.",
  },
] as const;

const FORMATS = [
  {
    title: "60-minute talk",
    body: "A focused talk with time for questions. Works well for lunch-and-learns, halaqas, chapter meetings and staff meetings.",
  },
  {
    title: "90-minute workshop",
    body: "More hands-on. Includes short guided grounding practices and a take-home sheet with the tools we cover.",
  },
];

const AUDIENCES = [
  "Mosques and Islamic centers",
  "Muslim women’s and youth groups",
  "Muslim Student Associations at UTD, UTA, UNT, SMU and other campuses",
  "HR and wellness teams at Dallas–Fort Worth companies",
  "Moms’ groups and new-parent classes",
  "Birth and fertility centers",
];

/**
 * Educational talks for groups. Kept clearly separate from counseling: not group therapy, nobody
 * is asked to share, and attending doesn't make anyone a client. The "starting at" price is new
 * (Dec 2026) and needs Sarah's and Don Zablosky's OK before this page is published.
 */
function Workshops() {
  useEffect(() => {
    document.title = "Mental Health Workshops & Talks in Dallas–Fort Worth";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-6 pt-44 max-[340px]:pt-48 pb-20 sm:pt-40">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <a href="/" className="inline-flex min-h-11 items-center hover:text-foreground">
            Home
          </a>
        </nav>
        <p className="mt-4 text-sm font-semibold text-clay">Workshops & speaking</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Mental health talks for your community, campus or team
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Real conversations about stress, focus, faith and big life changes, in plain language and
          in English or Arabic. I’m Sarah Ateia, LPC Associate, supervised by Don Zablosky, LPC-S,
          and I bring practical, mind-body tools to groups across Dallas–Fort Worth and online.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#speaking-form" className={BUTTON.cta}>
            <Mail className="h-4 w-4" aria-hidden />
            Ask about a date
          </a>
          <a href={PHONE_HREF} className={BUTTON.secondary}>
            <Phone className="h-4 w-4" aria-hidden />
            Call {PHONE_DISPLAY}
          </a>
        </div>

        <h2 className={H2}>Topics</h2>
        <p className={P}>
          Each talk can be shaped around your group. These are the ones people ask for most.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-4">
          {TOPICS.map((topic) => (
            <li key={topic.title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <p className="font-serif text-xl text-foreground">{topic.title}</p>
              <p className="mt-1 text-sm font-semibold text-clay">{topic.hook}</p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{topic.body}</p>
            </li>
          ))}
        </ul>
        <p className={P}>
          Want to go deeper first? Read about{" "}
          <a href="/holistic-counseling/" className={A}>
            my holistic, mind-body approach
          </a>
          ,{" "}
          <a href="/adhd-therapy/" className={A}>
            counseling for focus and attention struggles
          </a>{" "}
          or{" "}
          <a href="/arabic-counseling/" className={A}>
            counseling in Arabic
          </a>
          .
        </p>

        <h2 className={H2}>Formats and fees</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FORMATS.map((format) => (
            <li key={format.title} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-serif text-lg text-foreground">{format.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{format.body}</p>
            </li>
          ))}
        </ul>
        <ul className={UL}>
          <li>In person in Dallas–Fort Worth, or online anywhere</li>
          <li>In English or Arabic</li>
          <li>Starting at $250, depending on format, travel and group size</li>
        </ul>

        <h2 className={H2}>Who I speak for</h2>
        <ul className={UL}>
          {AUDIENCES.map((audience) => (
            <li key={audience}>{audience}</li>
          ))}
        </ul>

        <h2 className={H2}>What these talks are, and aren’t</h2>
        <p className={P}>
          These are educational talks, not group therapy. Nobody is asked to share anything
          personal, and I don’t give advice about any one person’s situation during the event.
          Coming to a talk doesn’t make anyone a client. I share where to find support, including
          the{" "}
          <a href="/crisis/" className={A}>
            24/7 crisis lines
          </a>
          , at every talk. Everyone’s path looks different, so I don’t promise any particular
          result.
        </p>

        <section aria-labelledby="about-sarah" className="mt-14 flex flex-col gap-6 sm:flex-row">
          <img
            src={sarahHeadshot}
            alt="Sarah Ateia"
            width={160}
            height={160}
            loading="lazy"
            decoding="async"
            className="h-32 w-32 shrink-0 rounded-full object-cover sm:h-40 sm:w-40"
          />
          <div>
            <h2
              id="about-sarah"
              className="font-serif text-2xl leading-snug text-foreground sm:text-3xl"
            >
              About Sarah
            </h2>
            <p className={P}>
              Sarah Ateia, M.S., is an LPC Associate (Texas #104391) and Nationally Certified
              Counselor, supervised by Don Zablosky, LPC-S. She works with adults in Irving and
              across Dallas–Fort Worth through walk and talk sessions outdoors, and by telehealth
              anywhere in Texas. She grew up in a multicultural environment and speaks to groups in
              English and Arabic. Her talks lean on research-based, body-first tools like breathing,
              grounding and movement, explained without jargon.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              <a href="/about/" className={A}>
                More about Sarah
              </a>{" "}
              ·{" "}
              <a href="/resources/what-is-an-lpc-associate/" className={A}>
                What an LPC Associate is
              </a>{" "}
              ·{" "}
              <a href={LICENSE_VERIFY_URL} className={A}>
                Verify license
              </a>
            </p>
          </div>
        </section>

        <section
          id="speaking-form"
          aria-labelledby="speaking-form-heading"
          className="mt-14 scroll-mt-28 rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <h2
            id="speaking-form-heading"
            className="font-serif text-2xl leading-snug text-foreground sm:text-3xl"
          >
            Ask about a date
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Tell me a little about your group and what you have in mind. I’ll follow up to talk
            through topics, format and timing.
          </p>
          <SpeakingForm />
        </section>

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          Physicians and health professionals can also read{" "}
          <a href="/referral-partners/" className={A}>
            how to refer a patient
          </a>
          , or see{" "}
          <a href="/walk-and-talk-therapy-dallas/" className={A}>
            walk and talk therapy in Dallas
          </a>
          .
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          If someone is in crisis, they can call or text 988, call 911, or{" "}
          <a href="/crisis/" className={A}>
            find 24/7 help
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

const GROUPS = [
  "Mosque or Islamic center",
  "Campus group",
  "Workplace",
  "Parents’ group",
  "Health or birth center",
  "Other",
] as const;

const CHOICE_CLASS =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-input bg-card px-2 text-center text-[1rem] leading-tight text-foreground transition-colors hover:border-foreground has-[:checked]:border-cta has-[:checked]:bg-primary has-[:checked]:font-semibold has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cta/40";

/**
 * Asks only for the organizer's contact details and the event basics. There is no field about
 * anyone's health. Saved to the same "Call Requests" Sheet as the other forms, with the name
 * prefixed "Speaking inquiry" so these are easy to spot.
 */
function SpeakingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<{ field: string; message: string } | null>(null);
  const [ready, setReady] = useState(false);
  const turnstileBox = useRef<HTMLDivElement>(null);
  const turnstileId = useRef<string | undefined>(undefined);
  const turnstileStarted = useRef(false);

  const startSpamCheck = () => {
    if (!TURNSTILE_SITE_KEY || turnstileStarted.current) return;
    turnstileStarted.current = true;
    loadTurnstile()
      .then(() => {
        if (!turnstileBox.current || !window.turnstile) return;
        turnstileId.current = window.turnstile.render(turnstileBox.current, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: "interaction-only",
          size: "flexible",
        });
      })
      .catch(() => {
        turnstileStarted.current = false;
      });
  };

  useEffect(() => {
    setReady(true);
    return () => {
      if (turnstileId.current) window.turnstile?.remove(turnstileId.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = get("name");
    const organization = get("organization");
    const group = get("group");
    const topic = get("topic");
    const details = get("details");
    const phone = get("phone");
    const email = get("email");
    setFieldError(null);
    const fail = (field: string, message: string) => {
      setFieldError({ field, message });
      form.querySelector<HTMLInputElement>(`input[name="${field}"]`)?.focus();
    };

    if (phone.replace(/\D/g, "").length < 10)
      return fail("phone", "Please enter a 10-digit phone number.");
    if (!isValidEmail(email)) return fail("email", "Please check your email address.");

    const turnstileToken = data.get("cf-turnstile-response");
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      startSpamCheck();
      setError("The spam check is still finishing. Please wait a moment and try again.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(CALL_REQUEST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          // Uses the Sheet's existing columns, so nothing on the Sheet side needs to change.
          name: `Speaking inquiry: ${name}`,
          phone,
          email,
          contact_method: "Call",
          session_type: "",
          best_time: get("best_time"),
          reason: [
            "Speaking inquiry",
            group && `Group: ${group}`,
            organization && `Organization: ${organization}`,
            topic && `Topic: ${topic}`,
            details && `Event details: ${details}`,
          ]
            .filter(Boolean)
            .join(". "),
          _gotcha: data.get("_gotcha"),
          turnstile_token: turnstileToken,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error ?? "Submission failed.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      if (turnstileId.current) window.turnstile?.reset(turnstileId.current);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-6 rounded-2xl bg-secondary/50 p-6 text-center" role="status">
        <p className="font-serif text-2xl text-foreground">Thank you.</p>
        <p className="mt-2 text-base text-muted-foreground">
          I’ll get back to you about your event soon, usually within a few business days.
        </p>
      </div>
    );
  }

  const errorFor = (field: string) =>
    fieldError?.field === field ? (
      <span
        id={`talk-${field}-error`}
        role="alert"
        className="mt-1.5 block text-sm text-destructive"
      >
        {fieldError.message}
      </span>
    ) : null;
  const describedBy = (field: string) =>
    fieldError?.field === field ? `talk-${field}-error` : undefined;

  return (
    <form
      method="post"
      action={CALL_REQUEST_ENDPOINT}
      onSubmit={handleSubmit}
      onFocusCapture={startSpamCheck}
      className="mt-6 space-y-4"
    >
      <p className="rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">
        Just the event basics, please. If you’re looking for counseling for yourself,{" "}
        <a href="/" className="underline underline-offset-4">
          start here
        </a>{" "}
        instead.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Your name">
          <input
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            className="ds-input"
          />
        </Field>
        <Field label="Organization or group" optional>
          <input
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={100}
            className="ds-input"
          />
        </Field>
      </div>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-foreground">Type of group</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {GROUPS.map((group) => (
            <label key={group} className={CHOICE_CLASS}>
              <input type="radio" name="group" value={group} required className="sr-only" />
              {group}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Topic you’re interested in" optional>
        <select name="topic" defaultValue="" className="ds-input">
          <option value="">Not sure yet</option>
          {TOPICS.map((topic) => (
            <option key={topic.title} value={topic.title}>
              {topic.title}
            </option>
          ))}
        </select>
      </Field>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Field label="Phone">
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              aria-invalid={fieldError?.field === "phone" ? true : undefined}
              aria-describedby={describedBy("phone")}
              onInput={() => setFieldError(null)}
              className="ds-input"
            />
          </Field>
          {errorFor("phone")}
        </div>
        <div>
          <Field label="Email" optional>
            <input
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              aria-invalid={fieldError?.field === "email" ? true : undefined}
              aria-describedby={describedBy("email")}
              onInput={() => setFieldError(null)}
              className="ds-input"
            />
          </Field>
          {errorFor("email")}
        </div>
      </div>
      <Field label="Event details" optional>
        <textarea
          name="details"
          rows={3}
          maxLength={500}
          placeholder="Rough date, in person or online, English or Arabic, about how many people…"
          className="ds-input min-h-24"
        />
      </Field>
      <Field label="Best time to reach you">
        <input
          name="best_time"
          type="text"
          maxLength={100}
          placeholder="Weekdays after 4 pm…"
          required
          className="ds-input"
        />
      </Field>
      {/* Hidden from people. The Sheet script discards anything a bot fills in here. */}
      <input
        name="_gotcha"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      {TURNSTILE_SITE_KEY && <div ref={turnstileBox} />}
      <button
        type="submit"
        disabled={!ready || submitting}
        className={`${BUTTON.soft} w-full disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {submitting ? "Sending…" : "Send inquiry"}
      </button>
      {error && (
        <p role="alert" className="text-center text-sm text-destructive">
          {error} You can also call{" "}
          <a href={PHONE_HREF} className="underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      )}
      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        Used only to get back to you about your event.
        {TURNSTILE_SITE_KEY && (
          <>
            {" "}
            Spam protection by{" "}
            <a
              href="https://www.cloudflare.com/turnstile-privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              Cloudflare Turnstile
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

function Field({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-foreground">
        <span>{label}</span>
        {optional && (
          <span className="text-xs font-normal text-muted-foreground">
            <span className="sr-only"> </span>(optional)
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
