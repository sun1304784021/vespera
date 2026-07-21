import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { BlurText } from "./components/BlurText";
import { CinematicStarfield } from "./components/CinematicStarfield";
import { FadingVideo } from "./components/FadingVideo";
import { ArrowUpRight, Clock, Globe, MenuIcon, Play } from "./components/icons";
import { MOTION } from "./motion.config";

const HERO_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";
const CAPABILITIES_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4";

const navLinks = [
  ["Home", "#home"],
  ["Voyages", "#capabilities"],
  ["Worlds", "#capabilities"],
  ["Innovation", "#capabilities"],
  ["Plan Launch", "#launch"],
] as const;

const capabilityCards = [
  {
    title: "AI Scenery",
    tags: ["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"],
    body: "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.",
    iconPath: "M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z",
  },
  {
    title: "Batch Production",
    tags: ["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"],
    body: "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.",
    iconPath: "M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z",
  },
  {
    title: "Smart Lighting",
    tags: ["Ray Tracing", "Physical Shadows", "Studio Quality", "Sunlight Sync"],
    body: "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.",
    iconPath: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z",
  },
];

function entrance(delay: number, reduced: boolean | null) {
  return {
    initial: reduced ? false : { filter: `blur(${MOTION.entrance.blurPx}px)`, opacity: 0, y: MOTION.entrance.y },
    animate: { filter: "blur(0px)", opacity: 1, y: 0 },
    transition: { duration: MOTION.entrance.duration, delay: reduced ? 0 : delay, ease: MOTION.entrance.ease },
  };
}

function GlassButton({ children, href, strong = false, className = "" }: { children: ReactNode; href: string; strong?: boolean; className?: string }) {
  return (
    <motion.a
      href={href}
      className={`${strong ? "liquid-glass-strong" : "liquid-glass"} focus-ring inline-flex items-center justify-center gap-2 rounded-full ${className}`}
      whileHover={{ scale: MOTION.interaction.hoverScale }}
      whileTap={{ scale: MOTION.interaction.tapScale }}
      transition={{ duration: MOTION.interaction.duration }}
    >
      {children}
    </motion.a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Primary navigation" className="fixed inset-x-0 top-4 z-50 px-4 sm:px-8 lg:px-16">
      <div className="relative mx-auto flex max-w-[1440px] items-start justify-between">
        <a href="#home" aria-label="Vespera home" className="liquid-glass focus-ring flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-3xl italic text-white">
          v
        </a>

        <div className="liquid-glass absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full p-1.5 lg:flex">
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} className="focus-ring whitespace-nowrap rounded-full px-3 py-2 font-body text-sm font-medium text-white/90 hover:text-white">
              {label}
            </a>
          ))}
          <motion.a
            href="#launch"
            className="focus-ring ml-1 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-body text-sm font-medium text-black"
            whileHover={{ scale: MOTION.interaction.hoverScale }}
            whileTap={{ scale: MOTION.interaction.tapScale }}
          >
            Claim a Spot <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>

        <div className="hidden h-12 w-12 lg:block" aria-hidden="true" />
        <button
          className="liquid-glass focus-ring flex h-12 w-12 items-center justify-center rounded-full text-white lg:hidden"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon open={open} className="h-5 w-5" />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className="liquid-glass absolute right-0 top-14 flex w-[min(19rem,calc(100vw-2rem))] flex-col rounded-[1.25rem] p-2 lg:hidden"
              initial={{ opacity: 0, y: MOTION.menu.y, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: MOTION.menu.y, scale: 0.98 }}
              transition={{ duration: MOTION.menu.duration, ease: MOTION.entrance.ease }}
            >
              {navLinks.map(([label, href]) => (
                <a key={label} href={href} onClick={() => setOpen(false)} className="focus-ring rounded-full px-4 py-3 font-body text-sm font-medium text-white/90">
                  {label}
                </a>
              ))}
              <a href="#launch" onClick={() => setOpen(false)} className="focus-ring mt-1 inline-flex items-center justify-between rounded-full bg-white px-4 py-3 font-body text-sm font-medium text-black">
                Claim a Spot <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="home" className="relative flex min-h-[100svh] overflow-hidden bg-black">
      <FadingVideo src={HERO_VIDEO} className="absolute left-1/2 top-0 z-0 -translate-x-1/2 object-cover object-top" style={{ width: "120%", height: "120%" }} />

      <div className="relative z-10 flex min-h-[100svh] w-full flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col items-center justify-center px-4 pb-8 pt-28 text-center sm:pb-10">
          <motion.div {...entrance(MOTION.entrance.delays.badge, shouldReduceMotion)} className="liquid-glass mb-5 flex max-w-[calc(100vw-2rem)] items-center rounded-full p-1 font-body">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">New</span>
            <span className="truncate pr-3 pl-2.5 text-[11px] text-white/90 sm:text-sm">Maiden Crewed Voyage to Mars Arrives 2026</span>
          </motion.div>

          <BlurText text="Venture Past Our Sky Across the Universe" className="max-w-3xl font-heading text-[clamp(3.25rem,9vw,5.5rem)] italic leading-[0.8] tracking-[-0.06em] text-white" />

          <motion.p {...entrance(MOTION.entrance.delays.subheading, shouldReduceMotion)} className="mt-5 max-w-2xl font-body text-sm font-light leading-tight text-white sm:text-base">
            Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
          </motion.p>

          <motion.div {...entrance(MOTION.entrance.delays.ctas, shouldReduceMotion)} className="mt-6 flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <GlassButton href="#launch" strong className="px-5 py-2.5 font-body text-sm font-medium text-white">
              Start Your Voyage <ArrowUpRight className="h-5 w-5" />
            </GlassButton>
            <motion.a href="#capabilities" className="focus-ring inline-flex items-center gap-2 rounded-full px-2 py-2 font-body text-sm font-medium text-white" whileHover={{ x: MOTION.interaction.secondaryLinkX }}>
              View Liftoff <Play className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <motion.div {...entrance(MOTION.entrance.delays.stats, shouldReduceMotion)} className="mt-8 grid w-full max-w-[460px] grid-cols-2 gap-3 sm:gap-4">
            <StatCard icon={<Clock className="h-7 w-7" />} value="34.5 Min" label="Average Videos Watch Time" />
            <StatCard icon={<Globe className="h-7 w-7" />} value="2.8B+" label="Users Across the Globe" />
          </motion.div>
        </main>

        <motion.div {...entrance(MOTION.entrance.delays.partners, shouldReduceMotion)} className="flex flex-col items-center gap-4 px-4 pb-7 sm:pb-8">
          <span className="liquid-glass rounded-full px-3.5 py-1 text-center font-body text-[10px] font-medium text-white sm:text-xs">Collaborating with top aerospace pioneers globally</span>
          <div className="flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-1 font-heading text-2xl italic tracking-tight text-white md:gap-x-16 md:text-3xl" aria-label="Partners">
            {['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'].map((partner) => <span key={partner}>{partner}</span>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <motion.article className="liquid-glass flex min-h-[154px] flex-col items-start rounded-[1.25rem] p-4 text-left sm:min-h-[168px] sm:p-5" whileHover={{ y: MOTION.interaction.statHoverY }} transition={{ duration: MOTION.interaction.duration }}>
      <div className="text-white">{icon}</div>
      <div className="mt-auto font-heading text-[2rem] italic leading-none tracking-[-1px] text-white sm:text-4xl">{value}</div>
      <p className="mt-2 font-body text-[10px] font-light leading-tight text-white sm:text-xs">{label}</p>
    </motion.article>
  );
}

function Capabilities() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="capabilities" className="relative min-h-screen overflow-hidden bg-black">
      <FadingVideo src={CAPABILITIES_VIDEO} className="absolute inset-0 z-0 h-full w-full object-cover" />
      <div className="relative z-10 flex min-h-screen flex-col px-4 pb-10 pt-24 sm:px-8 md:px-16 lg:px-20">
        <motion.header
          className="mb-auto"
          initial={shouldReduceMotion ? false : { opacity: 0, y: MOTION.entrance.y, filter: `blur(${MOTION.entrance.blurPx}px)` }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: MOTION.section.viewportAmount }}
          transition={{ duration: MOTION.section.headingDuration, ease: MOTION.entrance.ease }}
        >
          <p className="mb-6 font-body text-sm text-white/80">// Capabilities</p>
          <h2 className="font-heading text-6xl italic leading-[0.9] tracking-[-3px] text-white md:text-7xl lg:text-[6rem]">
            Production<br />evolved
          </h2>
        </motion.header>

        <motion.div
          className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: { transition: { delayChildren: shouldReduceMotion ? 0 : MOTION.section.cardsDelay, staggerChildren: shouldReduceMotion ? 0 : MOTION.section.cardStagger } },
          }}
        >
          {capabilityCards.map((card) => (
            <CapabilityCard key={card.title} {...card} reduced={shouldReduceMotion} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CapabilityCard({ title, tags, body, iconPath, reduced }: (typeof capabilityCards)[number] & { reduced: boolean | null }) {
  return (
    <motion.article
      className="liquid-glass flex min-h-[340px] flex-col rounded-[1.25rem] p-5 sm:min-h-[360px] sm:p-6"
      variants={{
        hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 30, filter: `blur(${MOTION.entrance.blurPx}px)` },
        visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: MOTION.entrance.duration, ease: MOTION.entrance.ease } },
      }}
      whileHover={reduced ? undefined : { y: MOTION.section.cardHoverY }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="liquid-glass flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.75rem]">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current text-white" aria-hidden="true"><path d={iconPath} /></svg>
        </div>
        <div className="flex max-w-[74%] flex-wrap justify-end gap-1.5">
          {tags.map((tag) => <span key={tag} className="liquid-glass whitespace-nowrap rounded-full px-3 py-1 font-body text-[11px] text-white/90">{tag}</span>)}
        </div>
      </div>
      <div className="flex-1" />
      <div className="mt-6">
        <h3 className="font-heading text-3xl italic leading-none tracking-[-1px] text-white md:text-4xl">{title}</h3>
        <p className="mt-3 max-w-[32ch] font-body text-sm font-light leading-snug text-white/90">{body}</p>
      </div>
    </motion.article>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <CinematicStarfield />
      <Hero />
      <Capabilities />
      <div id="launch" className="sr-only" aria-hidden="true">Launch planning</div>
    </div>
  );
}
