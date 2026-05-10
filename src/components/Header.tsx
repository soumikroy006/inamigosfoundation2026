import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Heart } from "lucide-react";
import logo from "@/assets/iaf-logo.png";
import { useDonate } from "./DonateModal";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/causes", label: "Causes" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/volunteers", label: "Volunteers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { open: openDonate } = useDonate();
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo} alt="InAmigos Foundation" className="h-11 w-11 rounded-lg shadow-soft transition-transform group-hover:rotate-6" />
          <div className="leading-tight">
            <div className="font-display text-lg font-bold text-foreground">InAmigos<span className="text-primary">.</span></div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Foundation · IAF</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`story-link text-sm font-medium transition-colors ${path === n.to ? "text-primary" : "text-foreground/80 hover:text-primary"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={openDonate}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-warm px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-warm hover-lift"
          >
            <Heart className="h-4 w-4 fill-current" /> Donate Us
          </button>
          <button onClick={() => setOpen((o) => !o)} className="lg:hidden rounded-md p-2 text-foreground" aria-label="Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-card animate-fade-in">
          <div className="flex flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${path === n.to ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}
              >
                {n.label}
              </Link>
            ))}
            <button
              onClick={() => { setOpen(false); openDonate(); }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-warm px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Heart className="h-4 w-4 fill-current" /> Donate Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
