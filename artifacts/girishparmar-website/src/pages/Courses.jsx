import content from '../data/content.json';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';
import CTAButton from '../components/CTAButton';
import SEO from '../components/SEO';

export default function Courses() {
  const { courses, promotionalLinks } = content;

  return (
    <>
      <SEO
        title="Courses & Work"
        description="Practical Excel, AI, and Power BI courses plus related platforms and projects."
      />

      <Section
        title="Courses & Programs"
        subtitle="Practical training designed for working professionals."
      >
        <div className="card-grid">
          {courses.map((course, i) => (
            <Card key={i}>
              <h3 className="card-title">{course.title}</h3>
              <p className="card-text">{course.description}</p>
              <Button href={course.externalLink} external>
                Learn More
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Related Work" subtitle="Platforms and projects I run.">
        <div className="card-grid">
          {promotionalLinks.map((link, i) => (
            <Card key={i}>
              <h3 className="card-title">{link.title}</h3>
              <p className="card-text">{link.description}</p>
              <Button href={link.url} external>
                Visit
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: 'var(--space-md)', color: 'var(--muted)' }}>
            Prefer to start in the community first?
          </p>
          <CTAButton>Get Daily Excel Tips</CTAButton>
        </div>
      </Section>
    </>
  );
}