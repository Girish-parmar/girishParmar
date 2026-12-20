import { createFileRoute, Link } from "@tanstack/react-router";
import { companyStory, education, experience, highlights, importantCertificates, philosophy, site, whatsapp } from "@/data/content";
import { SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.name },
      {
        name: "description",
        content:
          "Girish Parmar. Teacher and trainer. 18 years of experience in a public sector company.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteFrame>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <figure className="mx-auto w-full max-w-md">
          <img
            src="/girish-parmar.png"
            alt="Portrait of Girish Parmar"
            className="aspect-[4/5] w-full rounded-2xl border border-line object-cover object-top shadow-[0_16px_40px_rgba(26,22,18,0.12)]"
          />
        </figure>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
            Teacher and trainer
          </p>
          <h1 className="mt-3 font-display text-5xl text-ink md:text-7xl">Girish Parmar</h1>
          <p className="mt-5 text-lg text-muted">
            A teacher and trainer from Surat. I help people who are stuck by turning a problem into one system they can use again.
          </p>
          <p className="mt-4 text-muted">{site.principle}</p>
          <p className="mt-6 inline-flex rounded-full bg-saffron/10 px-4 py-1.5 text-sm font-semibold text-saffron">
            {site.proof}
          </p>
          <div className="mt-8">
            <ExternalLink href={whatsapp.href}>{whatsapp.label}</ExternalLink>
          </div>
        </div>
      </section>

      <Section title="In short">
        <ul className="mx-auto max-w-3xl space-y-3">
          {highlights.map((item) => (
            <li key={item} className="flex gap-3 text-lg">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <Card key={item.degree}>
              <h3 className="font-display text-2xl">{item.degree}</h3>
              <p className="mt-3 text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="In my company">
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-ink">{companyStory}</p>
      </Section>

      <Section title="Achievements" lead="Two certificates, shown in full on their page.">
        <div className="grid gap-4 md:grid-cols-2">
          {importantCertificates.map((item) => (
            <Card key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                className="mb-5 w-full rounded-lg border border-line"
              />
              <h3 className="font-display text-2xl">{item.name}</h3>
              <p className="mt-3 text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/achievements"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-5 text-sm font-semibold text-ink hover:border-saffron hover:text-saffron"
          >
            See achievements
          </Link>
        </div>
      </Section>

      <Section title="Earlier work">
        <div className="grid gap-4 md:grid-cols-2">
          {experience.map((item) => (
            <Card key={item.role}>
              <h3 className="font-display text-2xl">{item.role}</h3>
              <p className="mt-3 text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="How I work">
        <div className="grid gap-4 md:grid-cols-3">
          {philosophy.map((line) => (
            <Card key={line}>
              <p className="font-display text-2xl leading-snug">{line}</p>
            </Card>
          ))}
        </div>
      </Section>
    </SiteFrame>
  );
}
