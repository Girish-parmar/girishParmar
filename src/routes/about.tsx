import { createFileRoute } from "@tanstack/react-router";
import { companyStory, education, experience, highlights, site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About | ${site.name}` },
      {
        name: "description",
        content:
          "Girish Parmar. Teacher and trainer in Excel, AI, and Power BI.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteFrame>
      <PageIntro
        kicker="About"
        title="Girish Parmar"
        lead="A teacher and trainer. I help people who are stuck by turning a problem into one system they can use again."
      />
      <div className="mx-auto max-w-3xl space-y-4 px-5 pb-6 md:px-8">
        <Card>
          <ul className="space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-display text-2xl">Education</h2>
          <ul className="mt-4 space-y-4">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="font-semibold">{item.degree}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-display text-2xl">In my company</h2>
          <p className="mt-4 leading-relaxed">{companyStory}</p>
        </Card>
        <Card>
          <h2 className="font-display text-2xl">Earlier work</h2>
          <ul className="mt-4 space-y-4">
            {experience.map((item) => (
              <li key={item.role}>
                <p className="font-semibold">{item.role}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Section>
        <div className="text-center">
          <ExternalLink href={whatsapp.href}>{whatsapp.label}</ExternalLink>
        </div>
      </Section>
    </SiteFrame>
  );
}
