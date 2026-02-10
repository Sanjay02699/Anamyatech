import '../pages/Clients.css';

export default function Clients() {
  const clients = [
    {
      id: 1,
      name: 'TechVision Inc.',
      industry: 'Technology',
      logo: 'TV',
      description: 'Developed a comprehensive AI-powered analytics platform that increased their revenue by 45%.',
      size: 'Enterprise',
      year: '2021'
    },
    {
      id: 2,
      name: 'Global Finance Solutions',
      industry: 'Finance',
      logo: 'GF',
      description: 'Implemented secure cloud migration and blockchain-based verification system for regulatory compliance.',
      size: 'Enterprise',
      year: '2020'
    },
    {
      id: 3,
      name: 'RetailPro Networks',
      industry: 'E-commerce',
      logo: 'RP',
      description: 'Built high-performance mobile app for omnichannel retail with real-time inventory management.',
      size: 'Large',
      year: '2022'
    },
    {
      id: 4,
      name: 'HealthFirst Medical',
      industry: 'Healthcare',
      logo: 'HF',
      description: 'Created HIPAA-compliant patient management system with telemedicine integration.',
      size: 'Enterprise',
      year: '2021'
    },
    {
      id: 5,
      name: 'ManufactureCo Global',
      industry: 'Manufacturing',
      logo: 'MC',
      description: 'Deployed IoT sensors and analytics platform for production optimization and waste reduction.',
      size: 'Large',
      year: '2022'
    },
    {
      id: 6,
      name: 'EduSmart Academy',
      industry: 'Education',
      logo: 'ES',
      description: 'Launched interactive learning management system serving 100,000+ students globally.',
      size: 'Medium',
      year: '2023'
    },
    {
      id: 7,
      name: 'LogisticX Solutions',
      industry: 'Logistics',
      logo: 'LX',
      description: 'Built real-time tracking and route optimization system reducing delivery time by 30%.',
      size: 'Large',
      year: '2023'
    },
    {
      id: 8,
      name: 'GreenEnergy Systems',
      industry: 'Energy',
      logo: 'GE',
      description: 'Developed renewable energy monitoring platform with predictive maintenance capabilities.',
      size: 'Medium',
      year: '2023'
    },
  ];

  const testimonials = [
    {
      id: 1,
      quote: 'The team at IT Company transformed our entire digital infrastructure. Their expertise and dedication made the difference between success and failure.',
      author: 'Sarah Johnson',
      title: 'CEO',
      company: 'TechVision Inc.',
      rating: 5
    },
    {
      id: 2,
      quote: 'We needed a cloud migration partner we could trust with our most critical systems. IT Company exceeded every expectation.',
      author: 'Michael Chen',
      title: 'CTO',
      company: 'Global Finance Solutions',
      rating: 5
    },
    {
      id: 3,
      quote: 'Their mobile app development skills are exceptional. The app we launched together is now our fastest-growing revenue stream.',
      author: 'Emma Rodriguez',
      title: 'Product Director',
      company: 'RetailPro Networks',
      rating: 5
    },
    {
      id: 4,
      quote: 'Working with IT Company on our healthcare platform was seamless. They understand compliance requirements deeply and deliver quality code.',
      author: 'Dr. James Wilson',
      title: 'Chief Medical Officer',
      company: 'HealthFirst Medical',
      rating: 5
    },
    {
      id: 5,
      quote: 'The IoT solution they built reduced our manufacturing costs significantly. Professional, innovative, and results-driven.',
      author: 'Robert Mueller',
      title: 'Operations Manager',
      company: 'ManufactureCo Global',
      rating: 5
    },
    {
      id: 6,
      quote: 'From concept to launch, IT Company delivered our learning platform on time and within budget. Highly recommended!',
      author: 'Lisa Thompson',
      title: 'Founder',
      company: 'EduSmart Academy',
      rating: 5
    },
  ];

  const stats = [
    { label: 'Clients Served', value: '150+' },
    { label: 'Projects Completed', value: '500+' },
    { label: 'Customer Satisfaction', value: '98%' },
    { label: 'Years Experience', value: '10+' },
  ];

  return (
    <div className="clients-page">
      {/* Hero Section */}
      <section className="clients-hero">
        <div className="clients-hero-content">
          <h1>Our Clients</h1>
          <p>Trusted by industry leaders across multiple sectors. We're proud to partner with companies that are transforming their industries.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Grid Section */}
      <section className="clients-grid-section">
        <div className="section-header">
          <h2>Featured Clients</h2>
          <p>A selection of our successful partnerships across industries</p>
        </div>

        <div className="clients-grid">
          {clients.map((client) => (
            <article key={client.id} className="client-card">
              <div className="client-logo-container">
                <div className="client-logo">{client.logo}</div>
              </div>

              <div className="client-content">
                <h3>{client.name}</h3>
                <div className="client-meta">
                  <span className="industry-badge">{client.industry}</span>
                  <span className="size-badge">{client.size}</span>
                </div>

                <p className="client-description">{client.description}</p>

                <div className="client-footer">
                  <span className="client-since">Since {client.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-header">
          <h2>Client Testimonials</h2>
          <p>What our clients say about working with us</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>

              <blockquote className="testimonial-quote">
                "{testimonial.quote}"
              </blockquote>

              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.author.charAt(0)}</div>
                <div className="author-info">
                  <p className="author-name">{testimonial.author}</p>
                  <p className="author-title">{testimonial.title}, {testimonial.company}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case Studies CTA */}
      <section className="case-studies-cta">
        <div className="cta-content">
          <h2>Interested in Learning More?</h2>
          <p>Explore our detailed case studies to see how we've helped clients achieve their goals.</p>
          <button className="cta-button">View Case Studies</button>
        </div>
      </section>
    </div>
  );
}
