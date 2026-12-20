import { createFileRoute } from "@tanstack/react-router";
import { certificates, importantCertificates, practice, site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: `Practice | ${site.name}` },
      {
        name: "description",
        content:
          "Trading research, data, language, automation, and the certificates behind the coaching.",
      },
    ],
  }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <SiteFrame>
      <PageIntro
        kicker="Practice"
        title="What sits behind the teaching"
        lead="Formal study, market certificates, and tools used to remove repeat work."
      />
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {practice.map((item) => (
            <Card key={item.title}>
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-3 text-muted">{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Important certificates">
        <div className="grid gap-6 md:grid-cols-2">
          {importantCertificates.map((item) => (
            <Card key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                className="mb-5 w-full rounded-lg border border-line"
              />
              <p className="font-semibold">{item.name}</p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Other certificates">
        <div className="grid gap-3 md:grid-cols-2">
          {certificates.map((item) => (
            <Card key={item.name}>
              <p className="font-semibold">{item.name}</p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ExternalLink href={whatsapp.href}>{whatsapp.label}</ExternalLink>
        </div>
      </Section>
    </SiteFrame>
  );
}
