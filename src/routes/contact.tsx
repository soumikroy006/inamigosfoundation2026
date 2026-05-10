import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./about";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { NGO } from "@/lib/ngo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact InAmigos Foundation" },
      { name: "description", content: "Get in touch with InAmigos Foundation — for partnerships, donations, CSR and volunteering opportunities." },
      { property: "og:title", content: "Contact InAmigos" },
      { property: "og:description", content: "Reach our team for partnerships, CSR & volunteering." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      <PageHero kicker="Contact" title="Let's build a better world — together." subtitle="For partnerships, CSR, donations, press or volunteering — we'd love to hear from you." />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[
              { Icon: MapPin, title: "Our Office", body: NGO.address },
              { Icon: Mail, title: "Email", body: `${NGO.email}\n${NGO.supportEmail}` },
              { Icon: Phone, title: "Phone", body: NGO.phone },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-warm text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            className="rounded-3xl border border-border bg-card p-8 md:p-10"
            onSubmit={(e) => { e.preventDefault(); alert("Dhanyavaad! Our team will respond within 24 hours."); (e.target as HTMLFormElement).reset(); }}
          >
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input required name="name" placeholder="Your name" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              <input required type="email" name="email" placeholder="Email" className="rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              <input name="subject" placeholder="Subject" className="sm:col-span-2 rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              <textarea required name="msg" rows={5} placeholder="Your message…" className="sm:col-span-2 rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-warm px-7 py-3 text-sm font-semibold text-primary-foreground shadow-warm hover-lift">
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
