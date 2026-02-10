import '../Common/Section.css';

export default function Section({ 
  title, 
  subtitle = null, 
  children,
  className = '',
  ...props 
}) {
  return (
    <section className={`section ${className}`} {...props}>
      {title && (
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="section-content">
        {children}
      </div>
    </section>
  );
}
