import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { promos, site, whatsapp } from "@/data/content";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/expertise", label: "Practice" },
  { to: "/achievements", label: "Achievements" },
  { to: "/courses", label: "Programs" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span
            aria-hidden
            className="grid size-9 grid-cols-2 gap-0.5 rounded-sm border border-saffron/40 p-1"
          >
            <span className="bg-saffron" />
            <span className="bg-ink/15" />
            <span className="bg-ink/15" />
            <span className="bg-saffron" />
          </span>
          <span className="font-display text-xl leading-none tracking-tight">
            Girish <span className="text-saffron">Parmar</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={
                  active
                    ? "text-sm font-semibold text-saffron"
                    : "text-sm font-medium text-ink hover:text-saffron"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md text-ink md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-line bg-paper px-5 py-3 md:hidden" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center text-base font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-footer text-footer-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl text-on-saffron">
            Girish <span className="text-saffron">Parmar</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{site.description}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-on-saffron uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {promos.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm hover:text-on-saffron"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-on-saffron uppercase">
            Connect
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm hover:text-on-saffron"
              >
                {whatsapp.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-sm hover:text-on-saffron">
                {site.email}
              </a>
            </li>
            <li className="text-sm">{site.location}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-5 py-5 text-center text-xs text-footer-muted">
        © {new Date().getFullYear()} Girish Parmar
      </p>
    </footer>
  );
}

export function StickyWhatsApp() {
  return (
    <a
      href={whatsapp.href}
      target="_blank"
      rel="noreferrer"
      className="fixed right-4 bottom-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-saffron px-5 text-sm font-semibold text-on-saffron shadow-lg shadow-saffron/30 md:hidden"
    >
      <MessageCircle className="size-4" aria-hidden />
      {whatsapp.sticky}
    </a>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
      <StickyWhatsApp />
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  lead,
}: {
  kicker?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="mx-auto max-w-3xl px-5 pt-16 pb-8 text-center md:px-8 md:pt-24">
      {kicker ? (
        <p className="text-xs font-semibold tracking-[0.18em] text-saffron uppercase">{kicker}</p>
      ) : null}
      <h1 className="mt-3 font-display text-4xl text-ink md:text-6xl">{title}</h1>
      {lead ? <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{lead}</p> : null}
    </header>
  );
}
