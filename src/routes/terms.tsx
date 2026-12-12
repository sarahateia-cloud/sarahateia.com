import { createFileRoute } from "@tanstack/react-router";
import { A, PolicyPage } from "@/components/policy-page";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

export const Route = createFileRoute("/terms")({
  component: Terms,
});

// Website terms and disclaimers. Fees, cancellation and no-show rules live in the client consent
// form, not here, so there's one source of truth. Not legal advice; have an attorney review.
const TERMS_UPDATED = "December 12, 2026";

function Terms() {
  return (
    <PolicyPage
      docTitle="Website Terms of Use | Sarah Ateia, LPC Associate"
      eyebrow="Terms"
      heading="Website terms of use."
      updated={TERMS_UPDATED}
      intro={
        <p>
          This website is run by Attya LLC for Sarah Ateia, LPC Associate, supervised by Don
          Zablosky, LPC-S. By using it, you agree to these terms. How your information is handled is
          explained in the <A href="/privacy/">privacy policy</A>.
        </p>
      }
      sections={[
        {
          heading: "Not for emergencies",
          body: (
            <p>
              This website, the call-back form, email, and text messages aren’t watched around the
              clock. If you’re in crisis, call or text 988, call 911, or go to the nearest emergency
              room. Local 24/7 lines are on the <A href="/crisis/">crisis resources page</A>.
            </p>
          ),
        },
        {
          heading: "Information, not counseling",
          body: (
            <>
              <p>
                Articles, guides, screening questionnaires, and calming tools on this site are for
                general education. They aren’t counseling, a diagnosis, or medical advice, and they
                don’t replace care from a qualified professional who knows your situation.
              </p>
              <p>
                Reading the site, sending the form, or having a free consultation doesn’t start a
                counseling relationship. Counseling begins only after we both agree to work together
                and you sign the <A href="/forms/client-consent.pdf">client consent form</A>.
              </p>
            </>
          ),
        },
        {
          heading: "Who can receive services",
          body: (
            <p>
              Sarah is licensed in Texas as an LPC Associate and practices under the supervision of
              Don Zablosky, LPC-S. Outdoor sessions take place in Dallas–Fort Worth. Online sessions
              are available only to people physically located in Texas at the time of each session.
              Sarah provides talk therapy only and doesn’t diagnose, do psychological testing, or
              prescribe medication. You can{" "}
              <A href="https://vo.licensing.hpc.texas.gov/datamart/selSearchType.do">
                verify her license
              </A>{" "}
              with the State of Texas.
            </p>
          ),
        },
        {
          heading: "Fees and cancellations",
          body: (
            <p>
              Fees, packages, and the cancellation and missed-session policy are explained in the{" "}
              <A href="/forms/client-consent.pdf">client consent form</A> you review before your
              first session, and on the <A href="/new-clients/">New Clients page</A>. If you’re
              paying for counseling yourself, you have the right to a Good Faith Estimate of the
              expected cost before services start.
            </p>
          ),
        },
        {
          heading: "Results",
          body: (
            <p>
              Counseling helps many people, but every person is different, and no particular result
              can be promised.
            </p>
          ),
        },
        {
          heading: "Links to other sites",
          body: (
            <p>
              This site links to other organizations, research, booking and payment services. They
              run independently and have their own terms and privacy practices. A link isn’t an
              endorsement of everything on that site.
            </p>
          ),
        },
        {
          heading: "Content and copyright",
          body: (
            <p>
              The writing and design on this site belong to Attya LLC unless noted. You’re welcome
              to share links to any page. Please ask before copying content elsewhere.
            </p>
          ),
        },
        {
          heading: "Accessibility",
          body: (
            <p>
              This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level
              AA. It works with screen readers and keyboards, supports light and dark mode, and
              respects your device’s reduced-motion setting. If anything is hard to use, please call
              or text <A href={PHONE_HREF}>{PHONE_DISPLAY}</A>, and I’ll fix it or get you the
              information another way.
            </p>
          ),
        },
        {
          heading: "Limits",
          body: (
            <p>
              The website is offered as is. Every effort is made to keep it accurate and current,
              but information can change, and Attya LLC isn’t responsible for how general website
              information is used. Nothing in these terms limits rights you have under Texas or
              federal law.
            </p>
          ),
        },
        {
          heading: "Texas law and changes",
          body: (
            <p>
              These terms are governed by the laws of Texas. If they change, the new version will be
              posted here with a new date.
            </p>
          ),
        },
      ]}
    />
  );
}
