import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./about";
import { Calendar, MapPin } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — InAmigos Foundation" },
      { name: "description", content: "Upcoming and past events by InAmigos Foundation — World Water Day, Day of Happiness, Women in Science and more." },
      { property: "og:title", content: "InAmigos Events" },
      { property: "og:description", content: "Join our community drives, awareness campaigns and celebrations." },
    ],
  }),
  component: EventsPage,
});

const EVENTS = [
  { date: "22 Mar 2026", tag: "Community", title: "World Water Day 2026", body: "Highlighting the importance of water conservation and collective action for clean water for all.", place: "Bilaspur, CG" },
  { date: "20 Mar 2026", tag: "Community", title: "International Day of Happiness", body: "Spreading joy, positivity & well-being through engaging activities and inspiring discussions.", place: "PAN India" },
  { date: "11 Feb 2026", tag: "Education", title: "Women & Girls in Science", body: "Celebrating the women shaping the scientific future of India.", place: "Online" },
  { date: "26 Jan 2026", tag: "Bachpanshala", title: "Republic Day Drawing Camp", body: "Drawing & art camp for slum children to celebrate the nation.", place: "Multiple locations" },
  { date: "15 Aug 2026", tag: "Community", title: "Independence Day Plantation Drive", body: "Plant a sapling, plant a future. Project Prakriti's flagship drive.", place: "PAN India" },
  { date: "02 Oct 2026", tag: "Seva", title: "Gandhi Jayanti Meal Drive", body: "Distribution of meals & essentials in 12 cities, honouring the Mahatma.", place: "12 cities" },
];

function EventsPage() {
  return (
    <div>
      <PageHero kicker="Our Events" title="Where change comes alive." subtitle="From drawing camps to mass plantation drives — meet us on the ground." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((e, i) => (
            <article key={e.title} className="group overflow-hidden rounded-3xl border border-border bg-card hover-lift animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="bg-gradient-warm p-6 text-primary-foreground">
                <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold uppercase">{e.tag}</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{e.title}</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-primary" /> {e.date}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" /> {e.place}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{e.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
