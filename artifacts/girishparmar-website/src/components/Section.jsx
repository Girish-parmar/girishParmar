export default function Section({
  children,
  title,
  subtitle,
  narrow = false,
  className = '',
  id
}) {
  return (
    <section className={`section ${className}`} id={id}>
      <div className={`container ${narrow ? 'section-narrow' : ''}`}>
        {(title || subtitle) && (
          <div className="section-header">
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
