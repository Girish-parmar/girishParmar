import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCertificate, site } from "@/data/content";
import { PageIntro, SiteFrame } from "@/components/site/shell";

export const Route = createFileRoute("/certificate/$id")({
  head: ({ params }) => {
    const found = getCertificate(params.id);
    return {
      meta: [{ title: found ? `${found.current.name} | ${site.name}` : `Certificate | ${site.name}` }],
    };
  },
  loader: ({ params }) => {
    const found = getCertificate(params.id);
    if (!found) throw notFound();
    return found;
  },
  component: CertificatePage,
});

function CertificatePage() {
  const data = Route.useLoaderData();
  const found = data ?? getCertificate(Route.useParams().id);
  if (!found) {
    return (
      <SiteFrame>
        <PageIntro kicker="Certificate" title="Update Soon" lead="This certificate will be added here." />
      </SiteFrame>
    );
  }
  const { current, previous, next } = found;

  return (
    <SiteFrame>
      <PageIntro kicker="Certificate" title={current.name} lead={current.detail} />
      <div className="mx-auto max-w-4xl px-5 pb-20 md:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link to="/achievements" className="text-sm font-semibold text-saffron hover:underline">
            ← Back
          </Link>
          {next ? (
            <Link
              to="/certificate/$id"
              params={{ id: next.id }}
              className="inline-flex min-h-11 items-center rounded-lg bg-saffron px-4 text-sm font-semibold text-on-saffron hover:bg-saffron-deep"
            >
              Next certificate →
            </Link>
          ) : null}
        </div>

        {current.href && current.image ? (
          <img src={current.href} alt={current.name} className="w-full rounded-xl border border-line" />
        ) : current.href ? (
          <embed
            title={current.name}
            src={current.href}
            type="application/pdf"
            className="h-[75vh] w-full rounded-xl border border-line bg-white"
          />
        ) : (
          <div className="rounded-xl border border-line bg-white px-6 py-16 text-center">
            <p className="font-display text-3xl text-saffron">Update Soon</p>
            <p className="mt-3 text-muted">This certificate will be added here.</p>
          </div>
        )}

        <div className="mt-8 rounded-xl border border-line bg-white px-6 py-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-saffron">
            Certificate contains knowledge
          </p>
          <p className="mt-2 text-ink">{current.knowledge}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          {previous ? (
            <Link
              to="/certificate/$id"
              params={{ id: previous.id }}
              className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-saffron hover:text-saffron"
            >
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/certificate/$id"
              params={{ id: next.id }}
              className="inline-flex min-h-11 items-center rounded-lg bg-saffron px-4 text-sm font-semibold text-on-saffron hover:bg-saffron-deep"
            >
              Next certificate →
            </Link>
          ) : null}
        </div>
      </div>
    </SiteFrame>
  );
}
