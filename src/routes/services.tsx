import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { services } from "@/lib/profile";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Alvi Hossain" },
      {
        name: "description",
        content:
          "Consulting services from Alvi Hossain — ERP advisory, B2B lead generation, sales process design and client success.",
      },
      { property: "og:title", content: "Services — Alvi Hossain" },
      {
        property: "og:description",
        content: "How Alvi Hossain works with software companies and B2B teams.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <SiteLayout>
      <PageHeader
        index="07 — Services"
        title="Services."
        intro="Nine ways I help software companies and B2B teams turn conversations into revenue."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="space-y-4">
          {services.map((s, i) => (
            <Reveal key={s.number} delay={i * 0.06}>
              <article className="group grid gap-6 rounded-3xl border border-navy/10 bg-card p-8 transition-colors hover:bg-forest hover:text-cream md:grid-cols-12 md:gap-10 md:p-10">
                <div className="md:col-span-3">
                  <p className="font-display text-6xl leading-none text-gold group-hover:text-gold">
                    {s.number}
                  </p>
                </div>
                <div className="md:col-span-6">
                  <h2 className="font-display text-3xl leading-tight md:text-5xl">{s.title}</h2>
                  <p className="mt-4 opacity-80">{s.description}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="font-mono-meta opacity-60">Deliverables</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span>—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
