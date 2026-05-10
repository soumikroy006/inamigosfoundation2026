import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { NGO } from "@/lib/ngo";
import { PageHero } from "./about";
import { useDonate } from "@/components/DonateModal";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Projects — InAmigos Foundation" },
      { name: "description", content: "Six flagship InAmigos projects: Seva, Bachpanshala, Jeev, Udaan, Prakriti and Vikas — touching lives across India." },
      { property: "og:title", content: "Six Projects · One Mission" },
      { property: "og:description", content: "Explore the InAmigos Foundation flagship initiatives." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { open } = useDonate();
  return (
    <div>
      <PageHero kicker="Our Projects" title="Six initiatives. One promise." subtitle="Each project is a structured, measurable response to a real human (and animal) need." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 space-y-10">
        {NGO.projects.map((p, i) => (
          <article key={p.slug} className={`grid gap-8 rounded-3xl border border-border bg-card p-8 md:p-10 md:grid-cols-[160px_1fr_auto] md:items-center hover-lift animate-fade-up`} style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-warm text-6xl shadow-warm">{p.emoji}</div>
            <div>
              <h2 className="font-display text-3xl font-bold">{p.name}</h2>
              <p className="mt-1 text-sm font-medium text-primary">{p.short}</p>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.long}</p>
            </div>
            <button onClick={open} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <Heart className="h-4 w-4" /> Support
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
