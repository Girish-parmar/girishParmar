export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  external = false,
  className = '',
  ...rest
}) {
  const classes = `btn btn-${variant} ${className}`.trim();

  if (href) {
    const linkProps = external
      ? { href, target: '_blank', rel: 'noopener noreferrer' }
      : { href };

    return (
      <a className={classes} {...linkProps} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
