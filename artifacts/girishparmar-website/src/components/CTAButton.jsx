import content from '../data/content.json';
import Button from './Button';

export default function CTAButton({ children, variant = 'primary', className = '' }) {
  const { whatsapp } = content;

  return (
    <Button
      href={whatsapp.link}
      external
      variant={variant}
      className={className}
    >
      {children || whatsapp.buttonText}
    </Button>
  );
}

export function SoftCTA({ text, variant = 'ghost' }) {
  return <CTAButton variant={variant}>{text}</CTAButton>;
}
