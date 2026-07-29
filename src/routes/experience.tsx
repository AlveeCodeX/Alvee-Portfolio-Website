import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { experience, experienceDetail, salesProcess, stats } from "@/lib/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Alvi Hossain" },
      {
        name: "description",
        content:
          "Sales experience of Alvi Hossain across Sparktech Agency, I-Venture Limited and Amin Tech Solutions.",
      },
      { property: "og:title", content: "Work Experience — Alvi Hossain" },
      {
        property: "og:description",
        content: "Detailed role-by-role experience in B2B software sales.",
      },
    ],
  }),
  component: Experience,
});

function Experience() {
  return (
    <SiteLayout>
      <PageHeader
        index="03 — Experience"
        title="Experience."
        intro="Two years, three companies, one thread: converting conversations into long-term software customers."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32 space-y-24">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.05}>
            <article className="grid gap-8 border-t border-navy/10 pt-10 md:grid-cols-12">
              <header className="md:col-span-4">
                <p className="font-mono-meta text-navy/50">
                  {e.period} · {e.total}
                </p>
                <h2 className="mt-3 font-display text-4xl leading-none text-navy md:text-6xl">
                  {e.company}
                </h2>
                <p className="mt-2 text-navy/60">{e.location}</p>
              </header>

              <div className="md:col-span-8 space-y-8">
                {experienceDetail[e.company] && (
                  <div className="space-y-6">
                    <p className="text-navy/80 md:text-lg">{experienceDetail[e.company].context}</p>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="font-mono-meta text-navy/50">Focus areas</p>
                        <ul className="mt-3 space-y-2">
                          {experienceDetail[e.company].focusAreas.map((f) => (
                            <li key={f} className="flex gap-3 text-navy/75">
                              <span className="mt-2 h-1 w-3 flex-none rounded-full bg-forest" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono-meta text-navy/50">Outcomes</p>
                        <ul className="mt-3 space-y-2">
                          {experienceDetail[e.company].impact.map((f) => (
                            <li key={f} className="flex gap-3 text-navy/75">
                              <span className="mt-2 h-1 w-3 flex-none rounded-full bg-gold" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {experienceDetail[e.company].tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-navy/20 px-3 py-1.5 text-sm text-navy/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {e.roles.map((r) => (
                  <div
                    key={r.title}
                    className="rounded-2xl border border-navy/10 bg-card p-6 md:p-8"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-navy md:text-3xl">{r.title}</h3>
                      <span className="font-mono-meta text-navy/50">{r.period}</span>
                    </div>
                    <ul className="mt-6 space-y-3">
                      {r.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-navy/80">
                          <span className="mt-2 h-1 w-4 flex-none rounded-full bg-gold" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="border-y border-navy/10 bg-cream-deep py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-y-10 px-6 md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-5xl leading-none text-navy md:text-6xl">
                {s.value}
                {s.suffix}
              </p>
              <p className="mt-3 max-w-[180px] text-sm text-navy/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-meta text-navy/50">How I sell</p>
            <h2 className="mt-4 font-display text-4xl leading-none text-navy md:text-5xl">
              The cycle I run.
            </h2>
            <p className="mt-6 text-navy/70">
              Every role above sharpened one part of this sequence. Together they became a
              repeatable way of working rather than a set of tricks.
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
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            <p className="font-mono-meta text-cream/50">Career path</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-6xl">
              Trainee to senior in under a year.
            </h2>
          </div>
          <div className="md:col-span-7 space-y-6 text-cream/80 md:text-lg">
            <p>
              I started in telemarketing in October 2024, moved into a dedicated telesales desk in
              2025, joined Sparktech Agency as a trainee that September, and was promoted twice
              within the following year — Executive in December 2025, Senior Executive in July 2026.
            </p>
            <p>
              Each step added scope: bigger accounts, more stakeholders, longer cycles, and more
              responsibility for the commercial outcome rather than just the conversation.
            </p>
            <p>
              What hasn't changed is the basics — call preparation, honest discovery, and follow-up
              that arrives when I said it would.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
