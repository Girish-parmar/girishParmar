import { createFileRoute } from "@tanstack/react-router";
import { comingNext, products, promos, site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: `Programs | ${site.name}` },
      { name: "description", content: site.description },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <SiteFrame>
      <PageIntro
        kicker="Programs"
        title="What you can join now"
        lead="Each program is for a student or a working professional who wants the skill, or a second income from it."
      />
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((item) => (
            <Card key={item.title}>
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-3 flex-1 text-muted">{item.description}</p>
              <div className="mt-6">
                <ExternalLink href={whatsapp.href}>Ask on WhatsApp</ExternalLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Later" lead="Named, not open yet.">
        <div className="grid gap-3 md:grid-cols-2">
          {comingNext.map((item) => (
            <Card key={item}>
              <p className="text-lg">{item}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Sites">
        <div className="grid gap-4 md:grid-cols-3">
          {promos.map((item) => (
            <Card key={item.href}>
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-3 flex-1 text-muted">{item.description}</p>
              <div className="mt-6">
                <ExternalLink href={item.href} variant="ghost">
                  Visit
                </ExternalLink>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </SiteFrame>
  );
}
