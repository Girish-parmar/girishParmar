import content from '../data/content.json';
import Section from '../components/Section';
import Card from '../components/Card';
import CTAButton from '../components/CTAButton';
import SEO from '../components/SEO';

export default function Expertise() {
  const { expertise } = content;

  return (
    <>
      <SEO
        title="Expertise"
        description="Areas of expertise including modern Excel, AI productivity, Power BI, and professional communication."
      />

      <Section
        title="Expertise"
        subtitle="Areas I help professionals improve."
        narrow
      >
        <div className="card-grid" style={{ gridTemplateColumns: '1fr' }}>
          {expertise.map((item, i) => (
            <Card key={i}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.25rem', lineHeight: 1.4 }}>
                  •
                </span>
                <p style={{ margin: 0, fontSize: '1.05rem' }}>{item}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: 'var(--space-md)', color: 'var(--muted)' }}>
            Want help applying any of these?
          </p>
          <CTAButton>Get Daily Excel Tips</CTAButton>
        </div>
      </Section>
    </>
  );
}