import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader, Reveal } from "@/components/motion-primitives";
import { profile } from "@/lib/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Alvi Hossain" },
      {
        name: "description",
        content:
          "Start a conversation with Alvi Hossain — email, phone, LinkedIn and a direct message form.",
      },
      { property: "og:title", content: "Contact — Alvi Hossain" },
      {
        property: "og:description",
        content: "Reach out to Alvi Hossain for ERP sales, B2B lead generation and consulting.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const company = data.get("company")?.toString().trim();
    const body = encodeURIComponent(
      [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        company ? `Company: ${company}` : null,
        "",
        data.get("message"),
        "",
        "— Sent from the Alvi Hossain portfolio",
      ]
        .filter((line) => line !== null)
        .join("\n"),
    );
    const subject = encodeURIComponent(`New enquiry from ${data.get("name")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Linkedin, label: "LinkedIn", value: "alvi-hossain", href: profile.linkedin },
  ];

  return (
    <SiteLayout>
      <PageHeader
        index="08 — Contact"
        title="Contact."
        intro="I read every message. Tell me what you're working on and I'll get back within a day."
      />

      <section className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5 space-y-10">
            <Reveal>
              <div className="rounded-3xl border border-navy/10 bg-navy p-8 text-center text-cream md:p-10">
                <p className="font-mono-meta text-cream/50">Direct</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mx-auto mt-4 block break-words font-display text-2xl leading-tight underline-offset-4 hover:underline md:text-4xl"
                >
                  {profile.email}
                </a>
                <p className="mx-auto mt-6 max-w-sm text-cream/60">
                  Fastest way to reach me. Include a sentence on what you'd like to solve.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="divide-y divide-navy/10 border-y border-navy/10">
                {details.map((d) => (
                  <li key={d.label} className="flex items-center gap-4 py-5">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream-deep text-navy">
                      <d.icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <p className="font-mono-meta text-navy/50">{d.label}</p>
                      {d.href ? (
                        <a
                          href={d.href}
                          {...(d.label === "LinkedIn"
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                          className="text-navy hover:text-forest"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-navy">{d.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={submit}
                className="rounded-3xl border border-navy/10 bg-card p-8 md:p-10"
              >
                <p className="font-mono-meta text-navy/50">Send a message</p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <Field name="name" label="Your name" required />
                  <Field name="email" label="Email" type="email" required />
                </div>
                <div className="mt-6">
                  <Field name="company" label="Company (optional)" />
                </div>
                <div className="mt-6">
                  <Field name="message" label="What are you working on?" textarea required />
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <p className="text-xs text-navy/50">
                    By sending, you agree to be contacted at the email above.
                  </p>
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-cream"
                  >
                    {sent ? "Opening your email app…" : "Send message"}
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const cls =
    "peer w-full border-b border-navy/25 bg-transparent px-0 py-3 text-navy placeholder-transparent outline-none transition-colors focus:border-navy";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} required={required} rows={5} placeholder={label} className={cls} />
      ) : (
        <input type={type} name={name} required={required} placeholder={label} className={cls} />
      )}
      <span className="pointer-events-none absolute left-0 top-0 -translate-y-4 text-xs font-mono-meta text-navy/50 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-0 peer-focus:-translate-y-4 peer-focus:text-xs peer-focus:font-mono-meta">
        {label}
      </span>
    </label>
  );
}
