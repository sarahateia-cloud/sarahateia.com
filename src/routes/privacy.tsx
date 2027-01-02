import { createFileRoute } from "@tanstack/react-router";
import { A, PolicyPage } from "@/components/policy-page";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import { GOATCOUNTER_CODE } from "@/lib/visit-count";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
});

// Plain description of what this website actually does with information. Keep it matching the
// code: the call-back form (src/components/consultation-dialog.tsx), analytics
// (src/components/analytics.tsx, src/lib/visit-count.ts), Stripe links. When GOATCOUNTER_CODE is
// first set, change PRIVACY_UPDATED and the /privacy/ lastmod in public/sitemap.xml. Not legal advice; have an attorney
// review before relying on it. Client records are covered by the Notice of Privacy Practices.
const PRIVACY_UPDATED = "December 20, 2026";

function Privacy() {
  return (
    <PolicyPage
      docTitle="Website Privacy Policy | Sarah Ateia, LPC Associate"
      eyebrow="Privacy"
      heading="Website privacy policy."
      updated={PRIVACY_UPDATED}
      intro={
        <p>
          This page explains what this website collects and why. It covers the website only. Once
          you begin counseling, your records are protected under Texas law and the{" "}
          <A href="/forms/06-privacy-notice.pdf">Notice of Privacy Practices</A> you receive with
          your intake forms. The website is run by Attya LLC for Sarah Ateia, LPC Associate,
          supervised by Don Zablosky, LPC-S.
        </p>
      }
      sections={[
        {
          heading: "The short version",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>You can read every page without giving any personal information.</li>
              <li>I only ask for what I need to call you back or book a time.</li>
              <li>Please don’t send health details through the website, email, or text.</li>
              <li>Visit counting runs only if you accept it, and never for advertising.</li>
              <li>I don’t sell or rent your information, or share it for advertising.</li>
            </ul>
          ),
        },
        {
          heading: "The call-back form",
          body: (
            <>
              <p>
                If you ask for a call back, the form collects your first name, your phone number or
                email, how you’d like to be contacted, whether you’re interested in outdoor or
                online sessions, the best times to reach you, and, if you choose to answer, how you
                heard about me. It doesn’t ask about your health, and please don’t add health
                details.
              </p>
              <p>
                Your request is saved to a private Google spreadsheet that only I can open, and is
                used only to contact you about scheduling. Cloudflare Turnstile checks that the form
                is being sent by a person and not a spam program (see{" "}
                <A href="https://www.cloudflare.com/turnstile-privacy-policy/">
                  Cloudflare’s Turnstile privacy policy
                </A>
                ).
              </p>
            </>
          ),
        },
        {
          heading: "Booking and payment",
          body: (
            <>
              <p>
                “Request a Free Call” buttons open the same call-back form described above. I reach
                out to set up a time; there’s no online scheduler for new clients.
              </p>
              <p>
                Payment links open Stripe’s secure checkout. Stripe, and Klarna or Affirm if you
                choose them, collect your payment details directly. I never see your full card
                number. See <A href="https://stripe.com/privacy">Stripe’s privacy policy</A>.
              </p>
            </>
          ),
        },
        {
          heading: "Visit counting and cookies",
          body: (
            <>
              <p>
                This site uses Google Analytics only if you choose Accept on the cookie notice. Then
                Google receives the pages you view, the website or app that linked you here (such as
                Google or ChatGPT, never the full address you came from), how far you scroll and how
                long you stay, your device, browser, screen size and language, and your approximate
                location, and sets a cookie to recognize your browser on later visits. Advertising
                features are off, and Google’s link to your Google account is turned off.
              </p>
              <p>
                Visits to the crisis, New Clients, Screening Tools, and Calming Tools pages are
                never counted, and analytics isn’t set up to collect what you type into forms. You
                can change your choice or withdraw consent at any time with the “Visit counting”
                link at the bottom of every page. If you reject, no analytics cookie is set.
              </p>
              {GOATCOUNTER_CODE && (
                <p>
                  Separately, every visit adds to a simple page count kept with GoatCounter, a
                  privacy-focused counting service. It sets no cookie and saves nothing in your
                  browser. For each page it receives the page address and, on the first page of a
                  visit, the name of the site or app that linked you here (such as google.com or
                  chatgpt.com). Like any website, GoatCounter’s server sees your internet address
                  and browser when the count arrives. It records only your country and browser type
                  from them, uses them briefly to tell visits apart, and doesn’t keep your internet
                  address. The private pages listed above are never counted, and nothing is sent if
                  your browser has Global Privacy Control turned on.
                </p>
              )}
              <p>
                The site saves your Accept or Reject choice in your browser so it doesn’t ask again.
                That stays on your device and isn’t sent to me.
              </p>
              <p>
                If you arrive through a referral link from a doctor’s office (a link ending in
                “?ref=” and the office’s name), your browser keeps that office’s name only until you
                close the tab. If you then request a consultation, the office name is sent with your
                request so I know who pointed you my way. I don’t share anything back with the
                office.
              </p>
              <p>
                Links in my own ads work the same way. The link ends in “?ref=” and a short name for
                the ad, never anything about you. If you request a consultation, that name is sent
                with your request so I know which ad you saw. I don’t send it to the ad company.
              </p>
            </>
          ),
        },
        {
          heading: "Hosting",
          body: (
            <p>
              The site is hosted on GitHub Pages. Like most web hosts, GitHub may keep basic
              technical logs, such as IP addresses, to keep the service secure. See{" "}
              <A href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub’s privacy statement
              </A>
              .
            </p>
          ),
        },
        {
          heading: "Email, phone, and text",
          body: (
            <p>
              Regular email and text messages aren’t fully private. Please use them only for
              scheduling, and save anything personal for our sessions. If we work together, I’ll
              explain how to share forms securely.
            </p>
          ),
        },
        {
          heading: "Who sees your information",
          body: (
            <p>
              Only me, and the services named above that help run the site. As a supervised
              counselor, I may discuss clients with my clinical supervisor, which is explained in
              your consent form. I share information when the law requires it, for example to
              protect someone from serious harm. I don’t sell it or use it for advertising.
            </p>
          ),
        },
        {
          heading: "Children",
          body: (
            <p>
              This site is meant for adults. Please don’t submit the form if you’re under 18. A
              parent or guardian can reach out instead.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask what information I have from the website, ask me to correct it, or ask me
              to delete it, unless the law requires me to keep it. Call or text{" "}
              <A href={PHONE_HREF}>{PHONE_DISPLAY}</A>.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If this policy changes, the new version will be posted here with a new date. See also
              the <A href="/terms/">terms of use</A>.
            </p>
          ),
        },
      ]}
    />
  );
}
