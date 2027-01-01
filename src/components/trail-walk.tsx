import { useEffect, useRef, useState, type ReactNode } from "react";
import { grassBlades, hill, LiveOak, seeded } from "@/components/trail-scene";

/**
 * A short walk down the trail that plays with the scroll, then opens onto the photo inside it.
 *
 * The drawn trail sits over the photo in the same frame. As the frame moves up the screen, near
 * layers grow faster than far ones, so it feels like walking forward; the trees part, the
 * low sun fills the frame, and the photo comes up out of that light. The page itself scrolls normally: nothing pins and nothing takes over.
 *
 * The scene is added in the browser only as the visitor gets close, so it adds nothing to the
 * page's HTML or first load. With reduced motion, without JavaScript, or if the animation can't
 * load, the plain photo shows. Transform and opacity only.
 */
export function TrailWalk({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const frame = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Landed here directly (a link or a reload): leave the photo alone, don't cover it up.
        if (entry.boundingClientRect.top > window.innerHeight) setNear(true);
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!near || !el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: { trigger: el, start: "top 62%", end: "center 38%", scrub: 0.5 },
          })
          // The walk: the closer the layer, the faster it comes toward you.
          .to('[data-walk="far"]', { scale: 1.16 }, 0)
          .to('[data-walk="mid"]', { scale: 1.55 }, 0)
          .to('[data-walk="path"]', { scale: 2.1 }, 0)
          // The nearest trees part to either side.
          .to('[data-walk="left"]', { xPercent: -80, scale: 1.4, duration: 0.6 }, 0)
          .to('[data-walk="right"]', { xPercent: 80, scale: 1.4, duration: 0.6 }, 0)
          // You walk into the low sun, and the photo comes up out of the same warm light, so the
          // drawing and the photo are never seen through each other.
          .fromTo("[data-walk-light]", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.34)
          .to("[data-walk-scene]", { opacity: 0, duration: 0.3 }, 0.64)
          .fromTo("[data-walk-photo]", { scale: 1.12 }, { scale: 1, duration: 0.36 }, 0.6);
      }, el);
      revert = () => ctx.revert();
    };

    start().catch(() => {
      if (!cancelled) setNear(false);
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [near]);

  return (
    <figure ref={frame} className={`relative isolate overflow-hidden ${className}`}>
      <div data-walk-photo className="h-full w-full">
        {children}
      </div>
      {near ? <Scene /> : null}
    </figure>
  );
}

const LAYER = "absolute inset-0 h-full w-full will-change-transform";
// Every layer grows from the point where the path meets the horizon.
const HORIZON = { transformOrigin: "50% 71%" };
const VIEW = {
  viewBox: "90 0 1600 900",
  preserveAspectRatio: "xMidYMax slice",
  className: LAYER,
  style: HORIZON,
} as const;

function Scene() {
  return (
    <div
      data-walk-scene
      aria-hidden="true"
      className="trail-scene pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg {...VIEW} data-walk="far">
        <defs>
          <linearGradient id="walk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="trail-sky-top" />
            <stop offset="0.7" className="trail-sky-mid" />
            <stop offset="1" className="trail-sky-low" />
          </linearGradient>
          <radialGradient id="walk-sun">
            <stop offset="0" className="trail-sun-core" />
            <stop offset="1" className="trail-sun-core" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="-200" width="2200" height="900" fill="url(#walk-sky)" />
        <circle cx="960" cy="430" r="260" fill="url(#walk-sun)" opacity="0.9" />
        <circle cx="960" cy="430" r="58" className="trail-sun-disc" />
        <path d={hill(3, 520, 22, 260)} className="trail-hill-far" />
        <rect x="1590" y="520" width="200" height="380" className="trail-hill-far" />
      </svg>
      <svg {...VIEW} data-walk="mid">
        <path d={hill(7, 580, 26, 200)} className="trail-hill-mid" />
        <rect x="1590" y="590" width="200" height="310" className="trail-hill-mid" />
        <LiveOak x={640} y={606} s={0.7} seed={4} />
        <LiveOak x={1130} y={600} s={0.6} seed={9} />
        <LiveOak x={330} y={600} s={0.6} seed={17} />
        <LiveOak x={1420} y={600} s={0.75} seed={12} />
      </svg>
      <svg {...VIEW} data-walk="path">
        <defs>
          <linearGradient id="walk-path" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="trail-path-far" />
            <stop offset="1" className="trail-path-near" />
          </linearGradient>
        </defs>
        <path d={hill(11, 650, 18, 300)} className="trail-field" />
        <rect x="1590" y="650" width="200" height="250" className="trail-field" />
        <path
          d="M690 900 C760 820 700 760 790 712 C850 680 905 668 880 646 L900 646 C935 668 900 700 860 730 C800 772 900 830 1010 900 Z"
          fill="url(#walk-path)"
        />
        <path d={grassBlades(21, 420, 660, 900)} className="trail-grass" fill="none" />
      </svg>
      <NearOak side="left" />
      <NearOak side="right" />
      <div
        data-walk-light
        className="absolute inset-0 opacity-0"
        style={{
          background: "radial-gradient(circle at 54% 50%, var(--sky-mid), var(--sky-top) 90%)",
        }}
      />
    </div>
  );
}

/** Leaf clumps for a close live oak: many small overlapping rounds in a wide, low crown. */
function crown(seed: number) {
  const rand = seeded(seed);
  return Array.from({ length: 46 }, () => {
    const angle = rand() * Math.PI * 2;
    const reach = Math.sqrt(rand());
    return {
      cx: Math.round(250 + Math.cos(angle) * reach * 190),
      cy: Math.round(150 + Math.sin(angle) * reach * 92),
      r: Math.round(26 + rand() * 24),
    };
  }).sort((a, b) => b.cy - a.cy);
}

/** A close live oak at one side of the frame, whatever the frame's shape. */
function NearOak({ side }: { side: "left" | "right" }) {
  const clumps = crown(side === "left" ? 31 : 77);
  return (
    <svg
      viewBox="0 0 500 520"
      data-walk={side}
      className={`absolute -bottom-[6%] h-[86%] w-auto overflow-visible will-change-transform ${
        side === "left" ? "-left-[38%] sm:-left-[14%]" : "-right-[38%] sm:-right-[14%]"
      }`}
      style={{ transformOrigin: side === "left" ? "0% 100%" : "100% 100%" }}
    >
      <path
        d="M226 520 C240 430 232 350 222 290 C212 240 180 215 130 190 M248 520 C252 430 250 340 262 280 C275 235 320 215 372 185 M240 400 C240 320 246 250 250 170"
        className="trail-trunk"
        strokeWidth="24"
        strokeLinecap="round"
        fill="none"
      />
      {clumps.map((c, i) => (
        <circle key={i} {...c} className="trail-canopy" />
      ))}
      {/* Low sun catching the tops of the leaves. */}
      {clumps.map((c, i) => (
        <circle
          key={i}
          cx={c.cx + (side === "left" ? 6 : -6)}
          cy={c.cy - 8}
          r={c.r * 0.62}
          className="trail-hill-mid"
          opacity="0.28"
        />
      ))}
    </svg>
  );
}
