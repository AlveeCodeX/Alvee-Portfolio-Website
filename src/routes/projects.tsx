import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { projects } from "@/lib/profile";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Alvi Hossain" },
      {
        name: "description",
        content:
          "Selected sales projects and case studies by Alvi Hossain — ERP rollouts, CRM redesigns and outbound engines.",
      },
      { property: "og:title", content: "Case Studies — Alvi Hossain" },
      {
        property: "og:description",
        content: "Deep-dive case studies across ERP, CRM and lead generation.",
      },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <SiteLayout>
      <PageHeader
        index="04 — Projects"
        title="Projects."
        intro="A selection of sales projects — each one a real conversation turned into a real outcome."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32 space-y-32">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={0.05}>
            <article
              className={`grid gap-10 md:grid-cols-12 md:gap-16 ${i % 2 === 1 ? "md:[&>.media]:order-2" : ""}`}
            >
              <div className="media md:col-span-7 overflow-hidden rounded-3xl border border-navy/10">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-[380px] w-full object-cover md:h-[520px]"
                />
              </div>
              <div className="md:col-span-5 flex flex-col justify-center">
                <p className="font-mono-meta text-navy/50">
                  {String(i + 1).padStart(2, "0")} · {p.year}
                </p>
                <h2 className="mt-4 font-display text-4xl leading-[0.95] text-navy md:text-6xl">
                  {p.title}
                </h2>
                <p className="mt-3 text-navy/60">{p.client}</p>
                <p className="mt-6 text-navy/80">{p.summary}</p>

                <div className="mt-8">
                  <p className="font-mono-meta text-navy/50">Highlights</p>
                  <ul className="mt-3 space-y-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-navy/80">
                        <span className="mt-2 h-1 w-3 flex-none rounded-full bg-forest" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-navy/20 px-3 py-1 text-xs text-navy"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </SiteLayout>
  );
}
