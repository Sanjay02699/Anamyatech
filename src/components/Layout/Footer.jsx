import { Link } from 'react-router-dom';
import '../Layout/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Web Development', icon: '🌐' },
    { name: 'Mobile Apps', icon: '📱' },
    { name: 'Cloud Solutions', icon: '☁️' },
    { name: 'AI & Machine Learning', icon: '🤖' },
    { name: 'Cybersecurity', icon: '🔒' },
    { name: 'Consulting', icon: '💼' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com' },
    { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
    { name: 'Facebook', icon: 'f', url: 'https://facebook.com' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info Section */}
        <div className="footer-section footer-brand">
          <h3>⚡ IT Company</h3>
          <p>Leading IT solutions for modern businesses worldwide.</p>
          <div className="social-links">
            <span className="social-title">Follow Us:</span>
            <div className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title={social.name}
                  aria-label={`Visit our ${social.name} page`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/clients">Clients</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services Section */}
        <div className="footer-section">
          <h4>Services</h4>
          <ul className="services-grid">
            {services.map((service) => (
              <li key={service.name} className="service-item">
                <a href="#services" className="service-link">
                  <span className="service-icon">{service.icon}</span>
                  <span>{service.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Support Section */}
        <div className="footer-section">
          <h4>Legal & Support</h4>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#cookies">Cookie Policy</a></li>
            <li><Link to="/contact">Contact Support</Link></li>
            <li><a href="#sitemap">Sitemap</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {currentYear} IT Company. All rights reserved.</p>
          <p className="footer-tagline">Building tomorrow's solutions today</p>
        </div>
      </div>
    </footer>
  );
}
