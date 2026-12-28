#!/usr/bin/env node
/*
 * Checks that the live site still works for someone trying to reach Sarah. Runs on GitHub from
 * .github/workflows/site-check.yml (twice a day and after each publish). Exit code 1 = a problem.
 *
 * It never leaves anything behind: no call request, booking or payment. The form test fills in a
 * made-up name and number, but the send is caught inside the test browser and answered there, so
 * nothing reaches Google or the Call Requests sheet. The real form address is only opened (GET).
 *
 * Usage: node scripts/site-check.mjs [--origin https://www.sarahateia.com] [--pages-only]
 * --pages-only skips outside services, for checking a local build.
 * The form test needs playwright-core and Chrome; CHROME_PATH points at another Chromium.
 */
import { appendFileSync } from "node:fs";
import { connect } from "node:tls";

const argv = process.argv.slice(2);
const originArg = argv.indexOf("--origin");
const origin = (originArg >= 0 ? argv[originArg + 1] : "https://www.sarahateia.com").replace(
  /\/$/,
  "",
);
const pagesOnly = argv.includes("--pages-only");
const host = new URL(origin).hostname;
const domain = host.replace(/^www\./, "");

// Left out of the sitemap on purpose, but her ads and social bios point at them.
const UNLISTED = [
  "/links/",
  "/start/private-counseling/",
  "/start/walk-and-talk/",
  "/start/online-texas/",
];
const FORM_PAGES = ["/", ...UNLISTED];
const PORTAL = "https://sarahateia.sessionshealth.com/";
const TURNSTILE = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// The Accept line asks for a page like a browser does. Without it, the client portal answers 404.
const get = (url) =>
  fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; site-check/1.0)",
      Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
    },
    signal: AbortSignal.timeout(20_000),
  });

const results = [];
/** Runs one check, trying again before calling it a problem so a brief blip stays quiet. */
async function check(name, run) {
  for (let attempt = 1; ; attempt++) {
    try {
      const detail = await run();
      results.push({ ok: true, name, detail: detail ?? "" });
      return;
    } catch (err) {
      if (attempt === 3) {
        const cause = err.cause?.message ? ` (${err.cause.message})` : "";
        results.push({ ok: false, name, detail: `${err.message}${cause}`.split("\n")[0] });
        return;
      }
      await sleep(10_000);
    }
  }
}

async function checkPage(url) {
  const res = await get(url);
  if (res.status !== 200) throw new Error(`${url} answered ${res.status}`);
  const html = await res.text();
  if (!/<h1[\s>]/.test(html)) throw new Error(`${url} loaded without its main heading`);
  return html;
}

async function checkPages() {
  const res = await get(`${origin}/sitemap.xml`);
  if (res.status !== 200) throw new Error(`sitemap.xml answered ${res.status}`);
  const paths = [...(await res.text()).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(
    (m) => new URL(m[1].replace(/&amp;/g, "&")).pathname,
  );
  if (!paths.length) throw new Error("sitemap.xml lists no pages");
  const queue = [...new Set([...paths, ...UNLISTED])];
  const total = queue.length;
  const broken = [];
  const worker = async () => {
    for (let path; (path = queue.shift()); ) {
      await checkPage(origin + path).catch((err) => broken.push(err.message));
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (broken.length) {
    const more = broken.length > 5 ? `; and ${broken.length - 5} more` : "";
    throw new Error(`${broken.length} of ${total} pages: ${broken.slice(0, 5).join("; ")}${more}`);
  }
  return `${total} pages`;
}

async function checkHomeIsSearchable() {
  const html = await checkPage(`${origin}/`);
  const robots = html.match(/<meta[^>]*name="robots"[^>]*>/i)?.[0] ?? "";
  if (/noindex/i.test(robots)) throw new Error("the home page tells Google not to list it");
}

let endpoint;
/** Opens the call form on each page, fills it in and sends it to a stand-in, never to Google. */
async function checkForm(browser, path) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  let sent;
  try {
    // Block everything that isn't the site, so test visits never count in analytics.
    await context.route(
      (url) => url.origin !== new URL(origin).origin,
      (route) => route.abort(),
    );
    await context.route(/^https:\/\/([\w-]+\.)*(google|googleusercontent)\.com\//, (route) => {
      const request = route.request();
      if (request.method() !== "POST") return route.abort();
      sent = { url: request.url(), body: request.postData() ?? "" };
      return route.fulfill({
        status: 200,
        headers: { "access-control-allow-origin": "*" },
        contentType: "application/json",
        body: '{"ok":true}',
      });
    });
    // Cloudflare turns away test browsers, so a stand-in passes the spam check.
    await context.route(/^https:\/\/challenges\.cloudflare\.com\//, (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: `window.turnstile = {
          render(box) {
            box.innerHTML = '<input type="hidden" name="cf-turnstile-response" value="test">';
            return "test";
          },
          reset() {}, remove() {},
        };`,
      }),
    );
    const page = await context.newPage();
    page.setDefaultTimeout(15_000);
    await page.goto(origin + path, { waitUntil: "load" });
    const form = page.locator("[role=dialog] form[data-booking-form]");
    // The button works once the page's script has started, so tap again like a person would.
    for (let tap = 1; ; tap++) {
      await page.locator("main button[data-booking]").first().click();
      try {
        await form.waitFor({ timeout: 3_000 });
        break;
      } catch {
        if (tap === 4) throw new Error("tapping the free call button doesn't open the form");
      }
    }
    endpoint = (await form.getAttribute("action")) ?? undefined;
    await form.locator("[name=name]").fill("Site check");
    await form.locator("[name=phone]").fill("2145550100");
    await form.locator("[name=contact_method]").first().locator("xpath=..").click();
    await form.locator("[name=best_time]").fill("Test only");
    await form.locator("[name=cf-turnstile-response]").waitFor({ state: "attached" });
    await form.locator("button[type=submit]").click();
    await page
      .getByText("Thank you.", { exact: true })
      .waitFor()
      .catch(() => {
        throw new Error("the form opens, but sending it doesn't finish");
      });
    if (!sent?.body.includes("Site check")) throw new Error("the form didn't send what was typed");
    if (sent.url !== endpoint) throw new Error("the form sent to an unexpected address");
  } finally {
    await context.close();
  }
}

async function checkFormReceiver() {
  if (!endpoint) throw new Error("couldn't read the form's address from the site");
  const res = await get(endpoint);
  const at = new URL(res.url).hostname;
  // A live script answers from googleusercontent.com. A removed one is a 404, and one that lost
  // its public access sends people to a Google sign-in page.
  if (at === "accounts.google.com") throw new Error("Google now asks for a sign-in");
  if (res.status !== 200) throw new Error(`Google answered ${res.status}`);
  return `answered from ${at}`;
}

async function checkAnswers(url, mustContain = "") {
  const res = await get(url);
  if (res.status !== 200) throw new Error(`${url} answered ${res.status}`);
  if (!(await res.text()).includes(mustContain)) {
    throw new Error(`${url} opened without "${mustContain}"`);
  }
}

function certificateDaysLeft() {
  return new Promise((resolve, reject) => {
    const socket = connect({ host, port: 443, servername: host, timeout: 15_000 }, () => {
      const { valid_to } = socket.getPeerCertificate();
      socket.end();
      resolve(Math.floor((new Date(valid_to) - Date.now()) / 86_400_000));
    });
    socket.on("timeout", () => socket.destroy(new Error("timed out")));
    socket.on("error", reject);
  });
}

async function checkCertificate() {
  const days = await certificateDaysLeft();
  if (days < 10) throw new Error(`runs out in ${days} days and hasn't renewed itself`);
  return `${days} days left`;
}

async function checkDomain() {
  const res = await get(`https://rdap.verisign.com/com/v1/domain/${domain}`);
  if (res.status !== 200) throw new Error(`the registry answered ${res.status}`);
  const { events = [] } = await res.json();
  const expires = events.find((e) => e.eventAction === "expiration")?.eventDate;
  if (!expires) throw new Error("the registry gave no expiry date");
  const days = Math.floor((new Date(expires) - Date.now()) / 86_400_000);
  if (days < 21) throw new Error(`${domain} expires on ${expires.slice(0, 10)}`);
  return `paid until ${expires.slice(0, 10)}`;
}

async function checkForms() {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
  );
  try {
    await Promise.all(
      FORM_PAGES.map((path) => check(`Call form on ${path}`, () => checkForm(browser, path))),
    );
  } finally {
    await browser.close();
  }
}

await Promise.all([
  check("Website pages", checkPages),
  check("Home page can be found on Google", checkHomeIsSearchable),
  checkForms().catch((err) => {
    results.push({ ok: false, name: "Call form", detail: `test browser: ${err.message}` });
  }),
  ...(pagesOnly
    ? []
    : [
        check("Spam check on the form", () => checkAnswers(TURNSTILE)),
        check("Client portal", () => checkAnswers(PORTAL, "/clients/sign_in")),
        check("Security certificate", checkCertificate),
        check("Domain name", checkDomain),
      ]),
]);
if (!pagesOnly) await check("Call form receiver (Google)", checkFormReceiver);

const failed = results.filter((r) => !r.ok);
const lines = results.map(
  (r) => `${r.ok ? "OK     " : "PROBLEM"} ${r.name}${r.detail ? `: ${r.detail}` : ""}`,
);
console.log(lines.join("\n"));
console.log(failed.length ? `\n${failed.length} problem(s) found` : "\nEverything works");
for (const r of failed) console.log(`::error title=${r.name}::${r.detail}`);
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, "```\n" + lines.join("\n") + "\n```\n");
}
process.exitCode = failed.length ? 1 : 0;
