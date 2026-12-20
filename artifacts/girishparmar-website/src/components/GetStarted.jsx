import content from '../data/content.json';
import Section from './Section';
import Card from './Card';
import Button from './Button';
import CTAButton from './CTAButton';

export default function GetStarted() {
  const { getStarted, whatsapp, googleForms, promotionalLinks } = content;

  const resolveLink = (option) => {
    if (option.type === 'whatsapp') return whatsapp.link;
    if (option.type === 'form') return googleForms[option.formIndex]?.link;
    if (option.type === 'promo') return promotionalLinks[option.promoIndex]?.url;
    return '#';
  };

  return (
    <Section title={getStarted.title} subtitle={getStarted.subtitle}>
      <div className="card-grid">
        {getStarted.options.map((option) => (
          <Card key={option.id}>
            <h3 className="card-title">{option.title}</h3>
            <p className="card-text">{option.description}</p>
            {option.type === 'whatsapp' ? (
              <CTAButton>{option.buttonText}</CTAButton>
            ) : (
              <Button href={resolveLink(option)} external>
                {option.buttonText}
              </Button>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
