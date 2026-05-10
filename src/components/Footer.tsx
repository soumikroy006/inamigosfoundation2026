import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { NGO } from "@/lib/ngo";
import logo from "@/assets/iaf-logo.png";
import { useDonate } from "./DonateModal";

export function Footer() {
  const { open } = useDonate();
  return (
    <footer className="mt-20 border-t border-border bg-gradient-to-b from-background to-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="IAF" className="h-12 w-12 rounded-lg" />
            <div>
              <div className="font-display text-xl font-bold">InAmigos</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Foundation</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A Section 8 non-profit on a mission of <span className="text-primary font-semibold">Uniting Minds for Change</span> — across food, education, animal welfare, women empowerment, environment & youth development.
          </p>
          <div className="mt-4 flex gap-2">
            {[
              { Icon: Linkedin, href: NGO.socials.linkedin },
              { Icon: Instagram, href: NGO.socials.instagram },
              { Icon: Facebook, href: NGO.socials.facebook },
              { Icon: Twitter, href: NGO.socials.twitter },
              { Icon: Youtube, href: NGO.socials.youtube },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Useful Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[["/about","About Us"],["/projects","Projects"],["/causes","Causes"],["/events","Events"],["/gallery","Gallery"],["/volunteers","Volunteers"]].map(([to,label]) => (
              <li key={to}><Link to={to} className="text-muted-foreground hover:text-primary story-link">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Get Involved</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><button onClick={open} className="text-muted-foreground hover:text-primary story-link">Donate Us</button></li>
            <li><Link to="/volunteers" className="text-muted-foreground hover:text-primary story-link">Become a Volunteer</Link></li>
            <li><Link to="/contact" className="text-muted-foreground hover:text-primary story-link">Partner With Us</Link></li>
            <li><Link to="/about" className="text-muted-foreground hover:text-primary story-link">Internships</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg font-semibold">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {NGO.address}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> <a href={`mailto:${NGO.email}`} className="hover:text-primary">{NGO.email}</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {NGO.phone}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:px-6">
          <p>© {new Date().getFullYear()} InAmigos Foundation. All rights reserved.</p>
          <p>Crafted with ❤️ for change · 80G & 12A · ISO 9001:2015</p>
        </div>
      </div>
    </footer>
  );
}
