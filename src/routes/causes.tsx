import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./about";
import { useDonate } from "@/components/DonateModal";
import { Heart, Users, BookOpen, PawPrint, Sprout, GraduationCap, Utensils } from "lucide-react";

export const Route = createFileRoute("/causes")({
  head: () => ({
    meta: [
      { title: "Causes We Champion — InAmigos Foundation" },
      { name: "description", content: "Education, food, animal welfare, women empowerment, environment & youth — the causes InAmigos fights for." },
      { property: "og:title", content: "Causes — InAmigos Foundation" },
      { property: "og:description", content: "The fundamental causes powering our work." },
    ],
  }),
  component: CausesPage,
});

const CAUSES = [
  { Icon: Utensils, title: "Hunger Relief", goal: 200000, raised: 142500, desc: "Hot meals & ration kits for families in slums and villages." },
  { Icon: BookOpen, title: "Children's Education", goal: 50000, raised: 38200, desc: "Books, stationery & tutoring for slum children." },
  { Icon: PawPrint, title: "Animal Welfare", goal: 80000, raised: 51200, desc: "Food, vaccination & rescue for street animals." },
  { Icon: Users, title: "Women Empowerment", goal: 120000, raised: 64800, desc: "Vocational kits & micro-grants for women." },
  { Icon: Sprout, title: "Environment", goal: 60000, raised: 27300, desc: "Sapling drives & clean-ups across cities." },
  { Icon: GraduationCap, title: "Youth Skill-Building", goal: 90000, raised: 71400, desc: "Internships and soft-skill workshops for students." },
];

function CausesPage() {
  const { open } = useDonate();
  return (
    <div>
      <PageHero kicker="Our Causes" title="Where your kindness goes." subtitle="Choose a cause close to your heart. 100% of donations are directed to programme work." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAUSES.map(({ Icon, title, goal, raised, desc }, i) => {
            const pct = Math.min(100, Math.round((raised / goal) * 100));
            return (
              <div key={title} className="group rounded-3xl border border-border bg-card p-7 hover-lift animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-warm text-primary-foreground"><Icon className="h-6 w-6" /></div>
                <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>₹{raised.toLocaleString("en-IN")}</span>
                    <span className="text-muted-foreground">Goal ₹{goal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full bg-gradient-warm transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-1 text-xs font-semibold text-primary">{pct}% funded</div>
                </div>
                <button onClick={open} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary group-hover:bg-gradient-warm group-hover:text-primary-foreground transition-all">
                  <Heart className="h-4 w-4" /> Donate
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
