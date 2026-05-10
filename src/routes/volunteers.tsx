import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./about";
import { Star, Users } from "lucide-react";
import volunteer from "@/assets/volunteer-poster.jpeg";

export const Route = createFileRoute("/volunteers")({
  head: () => ({
    meta: [
      { title: "Volunteers — Become part of the InAmigos family" },
      { name: "description", content: "Join 200+ volunteers across 28 states. Sign up to volunteer with InAmigos Foundation today." },
      { property: "og:title", content: "Volunteer with InAmigos" },
      { property: "og:description", content: "All that's missing is YOU." },
    ],
  }),
  component: VolunteersPage,
});

const TEAM = [
  { name: "Faiz Khan", role: "Volunteer Supervisor — Uttar Pradesh", emoji: "🧑‍💼" },
  { name: "Manavi Jaiswal", role: "Junior Volunteer Associate", emoji: "👩‍🎓" },
  { name: "Akash .", role: "Volunteer Associate", emoji: "🧑‍🚀" },
  { name: "Situ Kumari Mahato", role: "Jr. HR Executive", emoji: "👩‍💼" },
  { name: "Govind Shukla", role: "Founder & CEO", emoji: "🌟" },
  { name: "You?", role: "All that's missing is U!", emoji: "🫶" },
];

function VolunteersPage() {
  return (
    <div>
      <PageHero kicker="Volunteers" title="All that's missing is YOU." subtitle="Helping others is the secret sauce to a happy life. Join 200+ volunteers across 28 states." />

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <img src={volunteer} alt="Volunteer with IAF" className="rounded-3xl shadow-warm" loading="lazy" />
          <div>
            <p className="font-hand text-3xl text-primary">Why volunteer?</p>
            <h2 className="font-display text-4xl font-bold">Skills, certificates & a lifetime of stories.</h2>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              {[
                "Real social-impact exposure on the ground.",
                "Stipend-based fundraising opportunity (no unpaid work).",
                "Certificates, LORs and continuous opportunities post internship.",
                "Mentorship from a national network of professionals.",
                "250+ interns have joined permanently — you could be next.",
              ].map((x) => (
                <li key={x} className="flex gap-2"><Star className="h-5 w-5 text-primary shrink-0" /> {x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center">
            <p className="font-hand text-3xl text-primary">Our Volunteers</p>
            <h2 className="font-display text-4xl font-bold">Meet a few of our amigos</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((t, i) => (
              <div key={t.name} className="rounded-2xl border border-border bg-card p-6 hover-lift animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-warm text-3xl shadow-soft">{t.emoji}</div>
                <h3 className="mt-4 font-display text-xl font-bold">{t.name}</h3>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <div className="flex items-center gap-3"><Users className="h-6 w-6 text-primary" /><h2 className="font-display text-2xl font-bold">Apply to volunteer</h2></div>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(e) => { e.preventDefault(); alert("Dhanyavaad! We'll reach out within 48 hours."); (e.target as HTMLFormElement).reset(); }}
          >
            <input required name="name" placeholder="Full name" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <input required type="email" name="email" placeholder="Email" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <input required name="city" placeholder="City & State" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <textarea name="why" rows={4} placeholder="Why do you want to volunteer?" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            <button className="rounded-full bg-gradient-warm px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm hover-lift">Submit Application</button>
          </form>
        </div>
      </section>
    </div>
  );
}
