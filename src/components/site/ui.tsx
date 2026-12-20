import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function ExternalLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "bg-saffron text-on-saffron hover:bg-saffron-deep"
      : "border border-line bg-transparent text-ink hover:border-saffron hover:text-saffron";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors ${styles}`}
    >
      {children}
      <ArrowUpRight className="size-4" aria-hidden />
    </a>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-[0_8px_30px_rgba(26,22,18,0.04)] md:p-8">
      {children}
    </article>
  );
}

export function Section({
  id,
  title,
  lead,
  children,
}: {
  id?: string;
  title?: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      {title ? (
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-display text-3xl text-ink md:text-5xl">{title}</h2>
          {lead ? <p className="mt-4 text-lg text-muted">{lead}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
