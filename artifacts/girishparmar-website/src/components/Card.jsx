export default function Card({ children, className = '', hover = true }) {
  const classes = `card ${className}`.trim();

  return (
    <div className={classes} style={hover ? undefined : { transform: 'none' }}>
      {children}
    </div>
  );
}
