import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./about";
import smiles from "@/assets/smiles-collage.jpeg";
import bachpanshala from "@/assets/bachpanshala.jpeg";
import jeev from "@/assets/jeev-animals.jpeg";
import they from "@/assets/they-need-you.jpeg";
import donateThree from "@/assets/donate-three.jpeg";
import volunteer from "@/assets/volunteer-poster.jpeg";
import hero from "@/assets/hero-children.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Moments of impact | InAmigos Foundation" },
      { name: "description", content: "A visual diary of meals served, classes taught, animals rescued and lives changed by InAmigos Foundation." },
      { property: "og:title", content: "InAmigos Gallery" },
      { property: "og:description", content: "Moments of impact." },
      { property: "og:image", content: hero },
    ],
  }),
  component: GalleryPage,
});

const GRID = [
  { src: hero, label: "Volunteers in action" },
  { src: bachpanshala, label: "Bachpanshala — Donate Now" },
  { src: smiles, label: "Smiles we serve" },
  { src: jeev, label: "Jeev — Animal welfare" },
  { src: they, label: "They Need You Now" },
  { src: donateThree, label: "Three pillars: Home · Education · Food" },
  { src: volunteer, label: "Volunteer with IAF" },
];

function GalleryPage() {
  return (
    <div>
      <PageHero kicker="Gallery" title="Moments of impact." subtitle="Every photograph is a memory. Every memory is a life touched." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [column-fill:_balance]">
          {GRID.map((g, i) => (
            <figure key={i} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover-lift animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <img src={g.src} alt={g.label} loading="lazy" className="w-full" />
              <figcaption className="px-4 py-3 text-sm font-medium text-muted-foreground">{g.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
