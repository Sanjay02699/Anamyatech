import '../Common/Card.css';

export default function Card({ 
  title, 
  children, 
  image = null,
  className = '',
  ...props 
}) {
  return (
    <div className={`card ${className}`} {...props}>
      {image && <img src={image} alt={title} className="card-image" />}
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}
