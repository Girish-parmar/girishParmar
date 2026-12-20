import content from '../data/content.json';

export default function StickyWhatsApp() {
  const { whatsapp } = content;

  return (
    <a
      href={whatsapp.link}
      target="_blank"
      rel="noopener noreferrer"
      className="sticky-whatsapp"
      aria-label={whatsapp.buttonText}
    >
      <span className="sticky-icon">💬</span>
      <span className="sticky-text">{whatsapp.stickyText}</span>
    </a>
  );
}
