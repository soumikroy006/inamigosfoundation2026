import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Award, Users, Globe, Sparkles, Quote, CheckCircle2 } from "lucide-react";
import hero from "@/assets/hero-children.jpg";
import smiles from "@/assets/smiles-collage.jpeg";
import bachpanshala from "@/assets/bachpanshala.jpeg";
import jeev from "@/assets/jeev-animals.jpeg";
import volunteerPoster from "@/assets/volunteer-poster.jpeg";
import { NGO } from "@/lib/ngo";
import { useDonate } from "@/components/DonateModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InAmigos Foundation — Uniting Minds for Change" },
      { name: "description", content: "Join InAmigos Foundation, a Section 8 NGO transforming 50,000+ lives across India through food, education, animal welfare, women empowerment, environment & youth programs." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { open: donate } = useDonate();
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative bg-gradient-hero">
        <div className="absolute -top-20 -left-20 h-72 w-72 bg-primary/30 animate-blob" />
        <div className="absolute top-40 right-0 h-96 w-96 bg-saffron/20 animate-blob" style={{ animationDelay: "4s" }} />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center md:px-6 md:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Section 8 NGO · 80G & 12A Certified
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              Uniting <span className="text-gradient-warm">Minds</span> for a Better{" "}
              <span className="font-hand text-primary">tomorrow</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              At <strong className="text-foreground">InAmigos Foundation</strong>, we believe in the power of collective action. Across food, education, animal welfare, women empowerment & environment — every contribution lights up a life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={donate} className="inline-flex items-center gap-2 rounded-full bg-gradient-warm px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-warm hover-lift">
                <Heart className="h-5 w-5 fill-current" /> Donate Us
              </button>
              <Link to="/volunteers" className="inline-flex items-center gap-2 rounded-full border-2 border-primary/40 px-7 py-3.5 text-base font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                Become a Volunteer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground">
              {["NITI Aayog", "ISO 9001:2015", "CSR-1", "Top NGO 2025"].map((t) => (
                <div key={t} className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-leaf" /> {t}</div>
              ))}
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-4 bg-gradient-warm opacity-20 blur-3xl rounded-[40%]" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-warm">
              <img src={hero} alt="Volunteers and children of InAmigos Foundation" className="h-[520px] w-full object-cover" width={1600} height={1024} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent p-6">
                <p className="font-hand text-2xl text-foreground">"Every smile has a story."</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card p-4 shadow-warm border border-border animate-float">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf/15 text-2xl">🌱</div>
                <div>
                  <div className="text-2xl font-bold font-display">50,000+</div>
                  <div className="text-xs text-muted-foreground">Lives Touched</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE — Achievements */}
      <section className="border-y border-border bg-foreground py-4 overflow-hidden">
        <div className="flex animate-marquee gap-12 whitespace-nowrap text-background/80 text-sm font-semibold">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex gap-12">
              {["⭐ Top 5 NGOs of 2025 — Mayor of Delhi","🏆 SPJIMR SICA Finalist 2025","🤝 1 Lakh+ Interns Onboarded","🌍 28 States Reached","💛 Founder Honoured by MP (Rajya Sabha)","📜 80G & 12A Certified","🛡️ ISO 9001:2015"].map((x) => <span key={x}>{x}</span>)}
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-6 md:grid-cols-4">
          {NGO.stats.map((s, i) => (
            <div key={s.label} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 hover-lift" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="font-display text-5xl font-bold text-gradient-warm">{s.value}</div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative">
            <img src={smiles} alt="Smiles from our beneficiaries" className="rounded-3xl shadow-warm" loading="lazy" />
          </div>
          <div>
            <p className="font-hand text-3xl text-primary">Get to know us</p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">A movement built on <span className="text-gradient-warm">compassion</span>.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Founded on <strong>23 September 2020</strong> by <strong>Mr. Govind Shukla</strong>, InAmigos Foundation is a Section 8 non-profit licensed by the Central Government of India and headquartered in Bilaspur, Chhattisgarh. We collaborate with corporates, governments and citizens to fuel six flagship projects spanning the most urgent needs of our nation.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {NGO.certifications.map((c) => (
                <div key={c} className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2">
                  <Award className="h-4 w-4 mt-0.5 text-primary shrink-0" /> <span>{c}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary story-link">
              Read our full story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-hand text-3xl text-primary">Our Causes</p>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Six projects. One mission.</h2>
            <p className="mt-4 text-muted-foreground">Every project is a promise — a structured, measurable response to real human (and animal) need.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NGO.projects.map((p, i) => (
              <Link
                key={p.slug}
                to="/projects"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 hover-lift"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="absolute right-4 top-4 text-5xl opacity-20 transition-transform group-hover:scale-125 group-hover:rotate-12">{p.emoji}</div>
                <div className="relative">
                  <div className="text-4xl">{p.emoji}</div>
                  <h3 className="mt-4 font-display text-2xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.short}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL/QUOTE */}
      <section className="mx-auto max-w-5xl px-4 py-24 text-center md:px-6">
        <Quote className="mx-auto h-12 w-12 text-primary/40" />
        <p className="mt-6 font-display text-3xl font-medium leading-relaxed md:text-4xl">
          "Somebody's donation is the reason behind their <span className="text-gradient-warm">smile</span> and food on their plate. <span className="font-hand text-4xl text-primary">Yours can too.</span>"
        </p>
        <button onClick={donate} className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-warm px-8 py-4 text-base font-semibold text-primary-foreground shadow-warm hover-lift">
          <Heart className="h-5 w-5 fill-current" /> Donate to a Cause
        </button>
      </section>

      {/* PROJECT SPOTLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <SpotCard img={bachpanshala} tag="Education" title="Bachpanshala — Where dreams begin" body="Books in tiny hands. Confidence in young hearts. Bachpanshala brings the classroom to slum communities across India." href="/projects" />
          <SpotCard img={jeev} tag="Animal Welfare" title="Jeev — Their lives depend on your kindness" body="Every day we feed and care for 50+ stray and abandoned animals — voiceless souls who deserve compassion." href="/projects" />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 md:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-warm p-10 text-primary-foreground md:p-16">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 animate-blob" />
          <div className="absolute -bottom-20 -left-10 h-80 w-80 rounded-full bg-white/10 animate-blob" style={{ animationDelay: "3s" }} />
          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-hand text-3xl">All that's missing is</p>
              <h2 className="font-display text-5xl font-bold md:text-6xl">YOU.</h2>
              <p className="mt-4 max-w-md text-primary-foreground/90">Volunteer with us, lead a fundraiser, or sponsor a meal. Helping others is the secret sauce to a happy life.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/volunteers" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover-lift">
                  <Users className="h-4 w-4" /> Volunteer
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-background/60 px-6 py-3 text-sm font-semibold hover:bg-background/10">
                  <Globe className="h-4 w-4" /> Partner With Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <img src={volunteerPoster} alt="Volunteer with InAmigos" className="mx-auto max-h-80 rounded-2xl object-contain shadow-warm" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SpotCard({ img, tag, title, body, href }: { img: string; tag: string; title: string; body: string; href: string }) {
  return (
    <Link to={href} className="group relative overflow-hidden rounded-3xl border border-border bg-card hover-lift">
      <div className="aspect-[16/10] overflow-hidden">
        <img src={img} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
      </div>
      <div className="p-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">{tag}</span>
        <h3 className="mt-2 font-display text-2xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{body}</p>
      </div>
    </Link>
  );
}
