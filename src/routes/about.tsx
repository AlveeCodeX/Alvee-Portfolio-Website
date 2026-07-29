import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { profile, aboutStory, aboutFacts, aboutBeyond, salesProcess } from "@/lib/profile";
import blueShirt from "@/assets/about-section.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Alvi Hossain" },
      {
        name: "description",
        content:
          "About Alvi Hossain — a software sales executive from Dhaka focused on ERP, B2B relationships and honest discovery.",
      },
      { property: "og:title", content: "About Alvi Hossain" },
      {
        property: "og:description",
        content: "The story, philosophy and approach behind Alvi Hossain's sales craft.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader
        index="01 — About"
        title="About."
        intro="I'm Alvi — a software sales executive based in Dhaka. I don't chase logos, I build relationships that outlast quarters."
      />

      <section className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <Reveal className="md:col-span-5">
          <div className="sticky top-32 mx-auto aspect-[3/4] w-full max-w-2xl overflow-hidden rounded-3xl border border-navy/10">
            <img
              src={blueShirt}
              alt="Alvi Hossain portrait"
              width={959}
              height={1280}
              loading="lazy"
              className="block h-full w-full object-cover object-[center_24%]"
            />
          </div>
        </Reveal>

        <div className="md:col-span-7 space-y-12">
          <Reveal>
            <p className="font-mono-meta text-navy/50">Philosophy</p>
            <p className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
              I believe great software sales is 80% listening. Everything else — the demo, the
              proposal, the negotiation — flows from actually understanding what the client is
              trying to fix.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono-meta text-navy/50">Bio</p>
            <div className="mt-4 space-y-4 text-navy/80 md:text-lg">
              <p>{profile.summary}</p>
              <p>
                I started on the phones — thousands of outbound calls at Amin Tech Solutions and
                I-Venture Limited. That desk taught me discipline: how to open a conversation,
                qualify with respect, and never waste a client's time.
              </p>
              <p>
                Today at Sparktech Agency I sell ERP and custom software solutions to mid-market
                businesses across Bangladesh — running discovery, tailored demos, and negotiations
                end-to-end.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-mono-meta text-navy/50">Working with me</p>
            <ul className="mt-4 divide-y divide-navy/10 border-y border-navy/10">
              {[
                ["Discovery first", "Never a pitch before I understand the problem."],
                ["Honest fit", "If it's not the right software, I'll tell you."],
                ["Structured follow-up", "Every conversation has a clear next step."],
                ["Long-term view", "Renewals and referrals matter more than any single close."],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="grid grid-cols-[140px_1fr] gap-6 py-5 md:grid-cols-[200px_1fr]"
                >
                  <span className="font-display text-xl text-navy">{k}</span>
                  <span className="text-navy/70">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-navy/10 bg-cream-deep py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="font-mono-meta text-navy/50">The long version</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-navy md:text-6xl">
            How a business student became a <em className="text-forest">software seller</em>.
          </h2>
          <div className="mt-16 grid gap-px bg-navy/10 md:grid-cols-3">
            {aboutStory.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <article className="h-full bg-cream-deep p-8 md:p-10">
                  <p className="font-mono-meta text-navy/50">
                    {String(i + 1).padStart(2, "0")} — {c.label}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-tight text-navy">{c.title}</h3>
                  <p className="mt-5 text-navy/75">{c.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-meta text-navy/50">My process</p>
            <h2 className="mt-4 font-display text-4xl leading-none text-navy md:text-5xl">
              Six steps, every deal.
            </h2>
            <p className="mt-6 text-navy/70">
              The same sequence whether it's a small trading company or a multi-department
              manufacturer. Consistency is what makes results repeatable.
            </p>
          </div>
          <div className="md:col-span-8 grid gap-px bg-navy/10 sm:grid-cols-2">
            {salesProcess.map((st, i) => (
              <Reveal key={st.step} delay={i * 0.05}>
                <div className="h-full bg-cream p-8">
                  <p className="font-mono-meta text-gold">{st.step}</p>
                  <h3 className="mt-3 font-display text-2xl text-navy">{st.title}</h3>
                  <p className="mt-3 text-navy/70">{st.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-navy py-24 text-cream md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <p className="font-mono-meta text-cream/50">Quick facts</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-6xl">The essentials.</h2>
          </div>
          <dl className="md:col-span-7 divide-y divide-cream/15 border-y border-cream/15">
            {aboutFacts.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[130px_1fr] gap-6 py-5 md:grid-cols-[200px_1fr]"
              >
                <dt className="font-mono-meta text-cream/50">{k}</dt>
                <dd className="text-cream/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <p className="font-mono-meta text-navy/50">Beyond the pipeline</p>
        <h2 className="mt-4 font-display text-4xl leading-none text-navy md:text-6xl">
          How I keep sharp.
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {aboutBeyond.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-navy/10 bg-card p-8">
                <h3 className="font-display text-2xl text-navy">{b.title}</h3>
                <p className="mt-3 text-navy/75">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
