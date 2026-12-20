import { createFileRoute } from "@tanstack/react-router";
import { certificates, importantCertificates, site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: `Achievements | ${site.name}` },
      {
        name: "description",
        content:
          "Quantsapp Option Certification Level 2 and EPAT Certificate of Excellence from QuantInsti.",
      },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <SiteFrame>
      <PageIntro
        kicker="Achievements"
        title="Certificates that matter"
        lead="Two market certificates, shown in full. Other study sits below."
      />
      <Section>
        <div className="grid gap-8">
          {importantCertificates.map((item) => (
            <Card key={item.name}>
              <img
                src={item.image}
                alt={item.name}
                className="w-full rounded-lg border border-line"
              />
              <h2 className="mt-5 font-display text-2xl">{item.name}</h2>
              <p className="mt-2 text-muted">{item.detail}</p>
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
