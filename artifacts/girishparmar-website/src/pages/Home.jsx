import content from '../data/content.json';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import CTAButton from '../components/CTAButton';
import GetStarted from '../components/GetStarted';
import SEO from '../components/SEO';

export default function Home() {
  const { hero, siteMeta, testimonials } = content;

  return (
    <>
      <SEO title="Home" description={siteMeta.description} />

      <Section className="hero">
        <h1>{hero.headline}</h1>
        <p className="lead">{hero.subheadline}</p>
        {hero.proof && <div className="proof">{hero.proof}</div>}
        <div className="btn-group" style={{ marginTop: 'var(--space-lg)' }}>
          <CTAButton />
          <Button href="/courses" variant="secondary">
            {hero.secondaryButtonText}
          </Button>
        </div>
      </Section>

      <GetStarted />

      <Section title="What Members Say">
        <div className="card-grid">
          {testimonials.map((t, i) => (
            <Card key={i}>
              <p className="testimonial-quote">“{t.quote}”</p>
              <div className="testimonial-meta">
                {t.name} · {t.role}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Why Join the Community?">
        <div className="card-grid">
          <Card>
            <h3 className="card-title">Daily Practical Tips</h3>
            <p className="card-text">
              Short, actionable Excel and AI tips you can use the same day.
            </p>
          </Card>
          <Card>
            <h3 className="card-title">Real Questions Answered</h3>
            <p className="card-text">
              Ask about formulas, workflows, or tools and get clear responses.
            </p>
          </Card>
          <Card>
            <h3 className="card-title">Focused Community</h3>
            <p className="card-text">
              Professionals improving their skills together — no noise.
            </p>
          </Card>
        </div>
        <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
          <CTAButton>Get Daily Excel Tips</CTAButton>
        </div>
      </Section>
    </>
  );
}
