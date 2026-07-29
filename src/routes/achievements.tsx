import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { achievements } from "@/lib/profile";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Alvi Hossain" },
      {
        name: "description",
        content: "Recognitions, milestones and wins across Alvi Hossain's sales career.",
      },
      { property: "og:title", content: "Achievements — Alvi Hossain" },
      {
        property: "og:description",
        content: "Milestones and recognitions across Alvi Hossain's career.",
      },
    ],
  }),
  component: Achievements,
});

function Achievements() {
  return (
    <SiteLayout>
      <PageHeader
        index="06 — Achievements"
        title="Achievements."
        intro="Milestones I'm proud of — measured in growth, trust and quotas honoured."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-8 md:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-navy/10 bg-card p-8 transition-colors hover:bg-navy hover:text-cream md:p-10">
                <span className="font-mono-meta opacity-60">{a.year}</span>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{a.title}</h3>
                <p className="mt-4 opacity-80">{a.description}</p>
                <span className="pointer-events-none absolute -bottom-16 -right-16 font-display text-[240px] leading-none text-navy/[0.04] group-hover:text-cream/10">
                  0{i + 1}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
