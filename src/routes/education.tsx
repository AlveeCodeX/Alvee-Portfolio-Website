import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { education, educationDetail, learning } from "@/lib/profile";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Alvi Hossain" },
      {
        name: "description",
        content:
          "Academic background of Alvi Hossain — BBA at Kabi Nazrul College, HSC and SSC in Business Studies.",
      },
      { property: "og:title", content: "Education — Alvi Hossain" },
      { property: "og:description", content: "Academic timeline and studies of Alvi Hossain." },
    ],
  }),
  component: Education,
});

function Education() {
  return (
    <SiteLayout>
      <PageHeader
        index="02 — Education"
        title="Education."
        intro="A business foundation that keeps growing — from secondary school to a BBA in progress."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="relative grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <p className="font-mono-meta text-navy/50">Timeline</p>
              <p className="mt-4 font-display text-3xl leading-tight text-navy">
                Formal training in business — the language of the customers I sell to every day.
              </p>
            </div>
          </div>

          <ol className="md:col-span-8 relative border-l border-navy/15 pl-8">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.1}>
                <li className="relative mb-14 last:mb-0">
                  <span className="absolute -left-[41px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-navy/30 bg-cream">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <p className="font-mono-meta text-navy/50">
                    {e.period} · {e.status}
                  </p>
                  <h3 className="mt-3 font-display text-3xl leading-tight text-navy md:text-5xl">
                    {e.school}
                  </h3>
                  <p className="mt-3 text-lg text-navy/75">{e.degree}</p>
                  <p className="mt-1 text-navy/60">{e.field}</p>
                  {educationDetail[e.school] && (
                    <div className="mt-6 rounded-3xl border border-navy/10 bg-card p-6 md:p-8">
                      <p className="text-navy/75">{educationDetail[e.school].note}</p>
                      <p className="mt-6 font-mono-meta text-navy/50">Key subjects</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {educationDetail[e.school].focus.map((f) => (
                          <li
                            key={f}
                            className="rounded-full border border-navy/20 px-3 py-1.5 text-sm text-navy/80"
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 font-mono-meta text-navy/50">Why it matters in sales</p>
                      <p className="mt-2 text-navy/75">{educationDetail[e.school].relevance}</p>
                    </div>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-navy/10 bg-cream-deep py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="font-mono-meta text-navy/50">Continuous learning</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-navy md:text-6xl">
            Training that happens <em className="text-forest">outside the classroom</em>.
          </h2>
          <div className="mt-16 grid gap-px bg-navy/10 md:grid-cols-2">
            {learning.map((l, i) => (
              <Reveal key={l.title} delay={i * 0.06}>
                <article className="h-full bg-cream-deep p-8 md:p-10">
                  <div className="flex items-baseline justify-between font-mono-meta text-navy/50">
                    <span>{l.provider}</span>
                    <span>{l.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl text-navy">{l.title}</h3>
                  <p className="mt-4 text-navy/75">{l.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-meta text-navy/50">Academic approach</p>
          </div>
          <div className="md:col-span-8 space-y-6 text-navy/80 md:text-lg">
            <p>
              I chose Business Studies at every level — SSC, HSC and now a BBA — because I wanted to
              understand the machinery of a company before trying to sell software into it.
              Accounting explains why a finance head resists change; operations explains why a
              warehouse manager does.
            </p>
            <p>
              Studying while working full-time isn't easy, but it keeps theory and practice in
              conversation. A pricing lecture on Monday shows up in a negotiation on Wednesday.
            </p>
            <p>
              My degree finishes in 2029. Until then, every semester is another set of vocabulary I
              can use with the decision-makers on the other side of the table.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
