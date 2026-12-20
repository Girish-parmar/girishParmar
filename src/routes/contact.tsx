import { createFileRoute } from "@tanstack/react-router";
import { site, whatsapp } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";
import { Card, ExternalLink } from "@/components/site/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact | ${site.name}` },
      { name: "description", content: `Business WhatsApp ${whatsapp.number}. ${site.email}.` },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteFrame>
      <PageIntro
        kicker="Contact"
        title="Business WhatsApp"
        lead={whatsapp.note}
      />
      <div className="mx-auto grid max-w-3xl gap-4 px-5 pb-20 md:px-8">
        <Card>
          <h2 className="font-display text-2xl">{whatsapp.number}</h2>
          <p className="mt-3 text-muted">This is the only WhatsApp for courses and coaching.</p>
          <div className="mt-6">
            <ExternalLink href={whatsapp.href}>{whatsapp.label}</ExternalLink>
          </div>
        </Card>
        <p className="pt-2 text-center text-muted">
          <a className="font-semibold text-saffron" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <span className="mx-2">·</span>
          {site.location}
        </p>
      </div>
    </SiteFrame>
  );
}
