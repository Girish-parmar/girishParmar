import content from '../data/content.json';
import Section from '../components/Section';
import Card from '../components/Card';
import CTAButton from '../components/CTAButton';
import SEO from '../components/SEO';

export default function About() {
  const { about, education, philosophy } = content;

  return (
    <>
      <SEO title="About" description={about.summary} />

      <Section title={about.title} narrow>
        <Card>
          <p style={{ fontSize: '1.1rem', marginBottom: 'var(--space-md)' }}>
            {about.summary}
          </p>
          {about.story && (
            <p style={{ fontSize: '1.05rem', marginBottom: 'var(--space-lg)', color: 'var(--muted)' }}>
              {about.story}
            </p>
          )}
          <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
            {about.highlights.map((item, i) => (
              <li key={i} style={{ display: 'flex', gap: '12px' }}>
                <span style={{ color: 'var(--accent)' }}>→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card style={{ marginTop: 'var(--space-md)' }}>
          <h3 className="card-title">Education</h3>
          {education.map((edu, i) => (
            <div key={i} style={{ marginBottom: '16px' }}>
              <strong>{edu.degree}</strong>
              {edu.institution && (
                <div style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
                  {edu.institution}
                </div>
              )}
            </div>
          ))}
        </Card>

        <Card style={{ marginTop: 'var(--space-md)' }}>
          <h3 className="card-title">{philosophy.title}</h3>
          <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
            {philosophy.points.map((point, i) => (
              <li key={i} style={{ display: 'flex', gap: '12px' }}>
                <span style={{ color: 'var(--accent)' }}>→</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section>
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: 'var(--space-md)', color: 'var(--muted)' }}>
            Ready to apply these ideas?
          </p>
          <CTAButton>Get Daily Excel Tips</CTAButton>
        </div>
      </Section>
    </>
  );
}
