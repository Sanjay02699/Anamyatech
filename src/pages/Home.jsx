import { Link } from 'react-router-dom';
import Section from '../components/Common/Section';
import Button from '../components/Common/Button';
import '../pages/Home.css';
import SEO from "../components/seo";

export default function Home() {    
    const services = [
        {
            id: 1,
            icon: '💻',
            title: 'Web Development',
            description: 'Custom web applications built with modern technologies like React, Node.js, and cloud platforms.'
        },
        {
            id: 2,
            icon: '📱',
            title: 'Mobile Development',
            description: 'Native iOS and Android apps, plus cross-platform solutions for maximum reach.'
        },
        {
            id: 3,
            icon: '☁️',
            title: 'Cloud Solutions',
            description: 'AWS, Azure, and Google Cloud expertise for scalable infrastructure and migration.'
        },
        {
            id: 4,
            icon: '🤖',
            title: 'AI & Machine Learning',
            description: 'Intelligent solutions leveraging AI/ML to automate and optimize your business processes.'
        },
    ];

    const whyChooseUs = [
        {
            id: 1,
            title: 'Expert Team',
            description: 'Seasoned professionals with 10+ years of industry experience'
        },
        {
            id: 2,
            title: 'Proven Track Record',
            description: '500+ successful projects delivered to Fortune 500 companies'
        },
        {
            id: 3,
            title: 'Innovation First',
            description: 'Latest technologies and best practices in every solution'
        },
        {
            id: 4,
            title: '24/7 Support',
            description: 'Dedicated support team always available for your needs'
        },
        {
            id: 5,
            title: 'Transparent Process',
            description: 'Clear communication and regular updates throughout project lifecycle'
        },
        {
            id: 6,
            title: 'Cost Effective',
            description: 'Maximized ROI with efficient solutions tailored to your budget'
        },
    ];

    const clientLogos = [
        { id: 1, name: 'TechCorp', initials: 'TC' },
        { id: 2, name: 'GlobalFinance', initials: 'GF' },
        { id: 3, name: 'RetailPro', initials: 'RP' },
        { id: 4, name: 'HealthFirst', initials: 'HF' },
        { id: 5, name: 'EduSmart', initials: 'ES' },
        { id: 6, name: 'ManufactureCo', initials: 'MC' },
    ];

    return (
        <>
            <SEO
                title="IT Company | Web & Software Development"
                description="We provide web, mobile, and cloud solutions for modern businesses."
                keywords="IT company, software development, web development"
            />
            <div className="home-page">
                {/* Hero Section */}
                <section className="hero" role="banner">
                    <div className="hero-content">
                        <h1 className="hero-title">Transform Your Business with Technology</h1>
                        <p className="hero-subtitle">Leading IT solutions for digital transformation. From web and mobile apps to AI and cloud infrastructure.</p>
                        <div className="hero-buttons">
                            <Link to="/contact">
                                <Button variant="primary" size="large">Get Started Today</Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="secondary" size="large">Explore Services</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="hero-background"></div>
                </section>

                {/* Services Overview Section */}
                <Section
                    title="Our Core Services"
                    subtitle="Comprehensive IT solutions tailored to your business needs"
                    className="services-section"
                >
                    {services.map((service) => (
                        <article key={service.id} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </article>
                    ))}
                </Section>

                {/* Why Choose Us Section */}
                <section className="why-choose-us">
                    <div className="why-choose-us-header">
                        <h2>Why Choose IT Company?</h2>
                        <p>We deliver excellence through innovation, expertise, and dedication</p>
                    </div>
                    <div className="why-choose-us-grid">
                        {whyChooseUs.map((item) => (
                            <div key={item.id} className="why-item">
                                <div className="why-item-number">{item.id}</div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Client Logos Section */}
                <section className="clients-section">
                    <div className="clients-header">
                        <h2>Trusted by Industry Leaders</h2>
                        <p>Our clients span across various industries and sectors</p>
                    </div>
                    <div className="clients-grid">
                        {clientLogos.map((client) => (
                            <div key={client.id} className="client-logo">
                                <div className="logo-placeholder">{client.initials}</div>
                                <p>{client.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Call to Action Section */}
                <section className="cta-section" role="region" aria-label="Call to action">
                    <div className="cta-content">
                        <h2>Ready to Transform Your Business?</h2>
                        <p>Let's discuss how our IT solutions can drive growth and innovation for your company</p>
                        <Link to="/contact">
                            <Button variant="primary" size="large">Schedule Free Consultation</Button>
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}
