import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal, SplitText, Counter } from "@/components/motion-primitives";
import portrait from "@/assets/hero-section.png";
import greyBlazer from "@/assets/intro-section.png";
import { profile, stats, experience, projects, services } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alvi Hossain — ERP Software Sales Executive" },
      {
        name: "description",
        content:
          "Premium personal portfolio of Alvi Hossain — B2B software sales, ERP solutions and client conversion.",
      },
      { property: "og:title", content: "Alvi Hossain — Software Sales Portfolio" },
      {
        property: "og:description",
        content:
          "A cinematic portfolio showcasing sales craft, case studies, and services by Alvi Hossain.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <Hero />
      <Marquee />
      <IntroBand />
      <StatsBand />
      <FeaturedWork />
      <ServicesTeaser />
    </SiteLayout>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative -mt-24 min-h-[100svh] overflow-hidden pt-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-6 px-6 pb-16 pt-16 md:px-10 md:pt-24">
        <div className="col-span-12 lg:col-span-8">
          <div className="flex items-baseline gap-4 font-mono-meta text-navy/50">
            <span>00 — Portfolio</span>
            <span className="h-px w-16 bg-navy/30" />
            <span>Dhaka</span>
          </div>
          <h1 className="mt-6 font-display text-[11vw] leading-[0.9] text-navy sm:text-[9vw] md:text-[6vw] lg:text-[5vw] whitespace-nowrap">
            <SplitText text="Alvi" />{" "}
            <em className="text-forest">
              <SplitText text="Hossain." />
            </em>
          </h1>

          <Reveal
            delay={0.6}
            className="mt-8 grid max-w-3xl gap-6 md:grid-cols-[1fr_auto] md:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-navy/75 md:text-lg">
              {profile.role} focused on B2B software — building pipeline, running honest discovery,
              and closing deals that stick.
            </p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-navy/25 px-5 py-2.5 text-sm text-navy transition-colors hover:bg-navy hover:text-cream md:self-end"
            >
              View case studies
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <motion.div style={{ y, scale }} className="col-span-12 lg:col-span-4 lg:mt-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-3xl border border-navy/10 bg-navy lg:mx-0 lg:aspect-[3/4]">
            <img
              src={portrait}
              alt="Alvi Hossain portrait"
              width={851}
              height={1280}
              fetchPriority="high"
              className="block h-full w-full object-cover object-[center_22%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
              <div className="rounded-2xl bg-cream/95 p-5 backdrop-blur">
                <p className="font-mono-meta text-navy/60">Currently</p>
                <p className="mt-2 font-display text-2xl text-navy">
                  Sr. Executive Sales <em className="text-forest">— Sparktech Agency</em>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 font-mono-meta text-navy/50"
        >
          <ArrowDown className="h-3 w-3" /> Scroll
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = [
    "B2B Sales",
    "ERP",
    "Lead Generation",
    "Discovery",
    "CRM",
    "Solution Selling",
    "Client Success",
    "Deal Closure",
  ];
  const doubled = [...words, ...words];
  return (
    <section className="border-y border-navy/10 bg-navy py-3.5 text-cream overflow-hidden">
      <div className="flex marquee-track whitespace-nowrap">
        {doubled.map((w, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 font-display text-lg md:text-2xl"
          >
            {w}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function IntroBand() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-40">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono-meta text-navy/50">01 — Intro</p>
          <div className="mt-6 aspect-[4/5] overflow-hidden rounded-3xl border border-navy/10">
            <img
              src={greyBlazer}
              alt="Alvi Hossain intro portrait"
              width={864}
              height={1088}
              loading="lazy"
              className="block h-full w-full object-cover object-[center_18%]"
            />
          </div>
        </div>
        <div className="md:col-span-8">
          <Reveal>
            <p className="max-w-3xl font-display text-2xl leading-snug text-navy md:text-[2rem] md:leading-[1.3]">
              I work at the intersection of <em className="text-forest">software</em> and{" "}
              <em className="text-forest">people</em>. My job isn't to push a product — it's to
              understand your operation, then match it with the right ERP or custom solution so your
              team stops firefighting and starts compounding.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 grid gap-6 sm:grid-cols-2">
            {profile.strengths.map((s) => (
              <div key={s} className="flex items-start gap-3 border-t border-navy/15 pt-4">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
                <span className="text-navy/80">{s}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="border-y border-navy/10 bg-cream-deep py-16 md:py-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-y-10 px-6 md:grid-cols-4 md:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div>
              <p className="font-display text-6xl leading-none text-navy md:text-7xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 max-w-[180px] text-sm text-navy/60">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedWork() {
  const featured = projects.slice(0, 3);
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono-meta text-navy/50">02 — Selected work</p>
          <h2 className="mt-4 font-display text-5xl leading-none text-navy md:text-7xl">
            Case studies.
          </h2>
        </div>
        <Link to="/projects" className="text-navy underline-offset-4 hover:underline">
          All projects →
        </Link>
      </div>

      <div className="space-y-6">
        {featured.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link
              to="/projects"
              className="group grid gap-6 rounded-3xl border border-navy/10 bg-card p-4 transition-colors hover:bg-navy hover:text-cream md:grid-cols-12 md:gap-10 md:p-6"
            >
              <div className="md:col-span-5 overflow-hidden rounded-2xl">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-80"
                />
              </div>
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <div className="flex items-center justify-between font-mono-meta opacity-60">
                    <span>
                      {p.year} · {p.client}
                    </span>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 font-display text-4xl leading-none md:text-6xl">{p.title}</h3>
                  <p className="mt-4 max-w-xl opacity-80">{p.summary}</p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-current/25 px-3 py-1 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <ExperienceTeaser />
    </section>
  );
}

function ExperienceTeaser() {
  return (
    <div className="mt-32 grid gap-12 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="font-mono-meta text-navy/50">03 — Track record</p>
        <h2 className="mt-4 font-display text-5xl leading-none text-navy md:text-6xl">
          Where I've built.
        </h2>
      </div>
      <div className="md:col-span-8 divide-y divide-navy/10 border-y border-navy/10">
        {experience.map((e) => (
          <div key={e.company} className="flex items-baseline justify-between py-6">
            <div>
              <p className="font-display text-2xl text-navy md:text-3xl">{e.company}</p>
              <p className="mt-1 text-sm text-navy/60">
                {e.roles[0].title} · {e.location}
              </p>
            </div>
            <p className="font-mono-meta text-navy/50">{e.period}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesTeaser() {
  return (
    <section className="relative overflow-hidden border-t border-navy/10 bg-navy text-cream">
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-meta text-cream/50">04 — Services</p>
            <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">How I can help.</h2>
            <Link
              to="/services"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm hover:bg-cream hover:text-navy"
            >
              Explore services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="md:col-span-8 grid gap-px bg-cream/10 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="bg-navy p-8">
                <p className="font-mono-meta text-gold">{s.number}</p>
                <h3 className="mt-4 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm text-cream/70">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
