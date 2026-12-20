import content from '../data/content.json';
import Section from '../components/Section';
import Card from '../components/Card';
import CTAButton from '../components/CTAButton';
import Button from '../components/Button';
import SEO from '../components/SEO';

export default function Contact() {
  const { contact, whatsapp, googleForms } = content;

  return (
    <>
      <SEO title="Contact" description={contact.description} />

      <Section title={contact.title} subtitle={contact.description} narrow>
        <div className="card-grid" style={{ gridTemplateColumns: '1fr', gap: 'var(--space-md)' }}>
          <Card>
            <h3 className="card-title">{whatsapp.buttonText}</h3>
            <p className="card-text">
              The fastest way to get tips and ask questions.
            </p>
            <CTAButton />
          </Card>

          {googleForms.map((form, i) => (
            <Card key={i}>
              <h3 className="card-title">{form.title}</h3>
              <p className="card-text">{form.description}</p>
              <Button href={form.link} external>
                Open Form
              </Button>
            </Card>
          ))}
        </div>

        <div style={{ marginTop: 'var(--space-xl)', textAlign: 'center', color: 'var(--muted)' }}>
          <p>
            Email:{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p style={{ marginTop: '8px' }}>{contact.location}</p>
        </div>
      </Section>
    </>
  );
}