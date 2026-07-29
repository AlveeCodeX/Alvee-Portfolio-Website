import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { skills } from "@/lib/profile";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Alvi Hossain" },
      {
        name: "description",
        content:
          "Sales, client, growth and tooling skills of Alvi Hossain — from B2B negotiation to CRM and ERP tooling.",
      },
      { property: "og:title", content: "Skills — Alvi Hossain" },
      { property: "og:description", content: "A full breakdown of Alvi Hossain's sales toolkit." },
    ],
  }),
  component: Skills,
});

function Skills() {
  return (
    <SiteLayout>
      <PageHeader
        index="05 — Skills"
        title="Skills."
        intro="The toolkit I bring to every conversation — half craft, half software."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-px bg-navy/10 md:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.05}>
              <div className="bg-cream p-8 md:p-12 h-full">
                <div className="flex items-baseline justify-between">
                  <p className="font-mono-meta text-navy/50">
                    Cluster {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-mono-meta text-navy/50">{group.items.length} skills</p>
                </div>
                <h2 className="mt-4 font-display text-5xl text-navy md:text-6xl">{group.group}</h2>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-navy/25 bg-cream px-4 py-2 text-sm text-navy transition-colors hover:bg-navy hover:text-cream"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
