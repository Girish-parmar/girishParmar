import { createFileRoute, Link } from "@tanstack/react-router";
import { certificates, epatCertificates, importantCertificates, site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { ExternalLink, Section } from "@/components/site/ui";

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
        title="Main certificates"
        lead="Quantsapp Option Certification Level 2, and the EPAT Certificate of Excellence."
      />
      <Section>
        <div className="grid gap-8">
          {importantCertificates.map((item) => (
            <Link key={item.id} to="/certificate/$id" params={{ id: item.id }} className="block">
              <figure>
                <img
                  src={item.href}
                  alt={item.name}
                  className="w-full rounded-xl border border-line"
                />
                <figcaption className="mt-4">
                  <h2 className="font-display text-2xl">{item.name}</h2>
                  <p className="mt-1 text-muted">{item.detail}</p>
                  <p className="mt-2 text-sm font-semibold text-saffron">View</p>
                </figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </Section>
      <Section title="EPAT modules" lead="Links only. Open the certificate.">
        <ul className="mx-auto max-w-3xl divide-y divide-line">
          {epatCertificates.map((item) => (
            <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </div>
              <Link
                to="/certificate/$id"
                params={{ id: item.id }}
                className="text-sm font-semibold text-saffron hover:underline"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Other certificates">
        <ul className="mx-auto max-w-3xl divide-y divide-line">
          {certificates.map((item) => (
            <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </div>
              <Link
                to="/certificate/$id"
                params={{ id: item.id }}
                className="text-sm font-semibold text-saffron hover:underline"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ExternalLink href={whatsapp.href}>{whatsapp.label}</ExternalLink>
        </div>
      </Section>
    </SiteFrame>
  );
}
