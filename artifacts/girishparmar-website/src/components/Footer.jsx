import content from '../data/content.json';

export default function Footer() {
  const { promotionalLinks, whatsapp, googleForms, contact } = content;

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              Girish <span style={{ color: '#9A3412' }}>Parmar</span>
            </div>
            <p>{content.siteMeta.description}</p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            {promotionalLinks.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer">
                {link.title}
              </a>
            ))}
          </div>

          <div className="footer-links">
            <h4>Connect</h4>
            <a href={whatsapp.link} target="_blank" rel="noopener noreferrer">
              {whatsapp.buttonText}
            </a>
            {googleForms.map((form, i) => (
              <a key={i} href={form.link} target="_blank" rel="noopener noreferrer">
                {form.title}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Girish Parmar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
