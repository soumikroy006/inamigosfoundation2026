import { createFileRoute } from "@tanstack/react-router";
import { Award, Target, Eye, Sparkles } from "lucide-react";
import { NGO } from "@/lib/ngo";
import smiles from "@/assets/smiles-collage.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About InAmigos Foundation — Our Story & Mission" },
      { name: "description", content: "Founded in 2020 by Govind Shukla, InAmigos Foundation is a Section 8 NGO with 80G, 12A, NITI Aayog & ISO 9001:2015 credentials." },
      { property: "og:title", content: "About InAmigos Foundation" },
      { property: "og:description", content: "Our story, mission, certifications and the team building India's most trusted youth-led NGO." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <PageHero kicker="About Us" title="A movement of compassion, born in 2020." subtitle="From a single meal shared to 50,000+ lives transformed — this is the InAmigos story." />

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <img src={smiles} alt="InAmigos Foundation impact" className="rounded-3xl shadow-warm" loading="lazy" />
          <div>
            <p className="font-hand text-3xl text-primary">Our Story</p>
            <h2 className="font-display text-4xl font-bold">Get to know us better</h2>
            <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
              <p>InAmigos Foundation was founded on <strong className="text-foreground">23 September 2020</strong> by <strong className="text-foreground">Mr. Govind Shukla</strong> (Founder & CEO). Headquartered in Bilaspur, Chhattisgarh, IAF is a Section 8 registered non-profit licensed by the Central Government of India.</p>
              <p>We hold <strong>80G & 12A certifications</strong>, are <strong>NITI Aayog NGO DARPAN</strong> registered, <strong>CSR-1 approved</strong>, and proud holders of the <strong>IAF ISO 9001:2015</strong> standard — ensuring transparency, accountability and high-quality programme delivery.</p>
              <p>Today, our network spans 200+ active volunteers across 28 states, and we've onboarded over <strong>1 Lakh+ interns</strong> through our 5-year partnership with Internshala — earning a place among India's top NGO employers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3 md:px-6">
          {[
            { Icon: Target, title: "Our Mission", body: "Provide a platform to all kinds of talents and people in need — and aim for the holistic development of society." },
            { Icon: Eye, title: "Our Vision", body: "An inclusive, compassionate and empowered India where every life is met with opportunity and dignity." },
            { Icon: Sparkles, title: "Our Promise", body: "Transparent records, audited impact, and every rupee directed to essential causes — across the country." },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7 hover-lift">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-warm text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="text-center">
          <p className="font-hand text-3xl text-primary">Recognition</p>
          <h2 className="font-display text-4xl font-bold">Awards & certifications</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Top 5 Best NGOs of the Year 2025 — Mayor of Delhi",
            "SPJIMR SICA Finalist 2025",
            "Founder honoured by MP (Rajya Sabha)",
            "Top Employers on Internshala",
            "1 Lakh+ Interns Onboarded",
            ...NGO.certifications,
          ].map((c) => (
            <div key={c} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <Award className="h-6 w-6 text-primary shrink-0" />
              <p className="text-sm font-medium">{c}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 md:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12">
          <p className="font-hand text-3xl text-primary">Why fundraising matters</p>
          <h2 className="font-display text-3xl font-bold md:text-4xl">More than money — it's movement.</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              "Alleviate the world's greatest needs",
              "Raise awareness for important causes",
              "Build a sense of unity and shared purpose",
              "Develop planning & prioritisation skills",
              "Sustain services for beneficiaries long-term",
              "Create lasting joy in giving",
            ].map((x) => (
              <li key={x} className="flex gap-2 text-sm"><span className="text-primary">✦</span> {x}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export function PageHero({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute -top-20 left-20 h-64 w-64 bg-primary/20 animate-blob" />
      <div className="absolute bottom-0 right-10 h-72 w-72 bg-saffron/20 animate-blob" style={{ animationDelay: "3s" }} />
      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:px-6 md:py-28 animate-fade-up">
        <p className="font-hand text-3xl text-primary">{kicker}</p>
        <h1 className="mt-2 font-display text-5xl font-bold md:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
      </div>
    </section>
  );
}
