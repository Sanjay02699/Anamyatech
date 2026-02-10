import { useState } from 'react';
import Section from '../components/Common/Section';
import Button from '../components/Common/Button';
import '../pages/Careers.css';

export default function Careers() {
  const [activeFilter, setActiveFilter] = useState('all');

  const positions = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      experience: '5+ years',
      type: 'Full-time',
      description: 'Build scalable web applications using React, Node.js, and cloud technologies. Lead technical decisions and mentor junior developers.',
      skills: ['React', 'Node.js', 'AWS', 'TypeScript', 'MongoDB']
    },
    {
      id: 2,
      title: 'Cloud Architect',
      department: 'Infrastructure',
      location: 'Remote',
      experience: '7+ years',
      type: 'Full-time',
      description: 'Design and implement scalable cloud solutions for enterprise clients. Work with AWS, Azure, and Google Cloud platforms.',
      skills: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'DevOps']
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'New York, NY',
      experience: '3+ years',
      type: 'Full-time',
      description: 'Create beautiful and user-friendly interfaces for web and mobile applications. Collaborate with product and engineering teams.',
      skills: ['Figma', 'UI Design', 'Prototyping', 'User Research', 'CSS']
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Austin, TX',
      experience: '4+ years',
      type: 'Full-time',
      description: 'Manage infrastructure and deployment pipelines. Improve system reliability and implement automation solutions.',
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'Linux', 'Terraform']
    },
    {
      id: 5,
      title: 'Junior Frontend Developer',
      department: 'Engineering',
      location: 'Remote',
      experience: 'Entry-level',
      type: 'Full-time',
      description: 'Build responsive web interfaces using React and modern JavaScript. Perfect opportunity to start your tech career.',
      skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git']
    },
    {
      id: 6,
      title: 'Data Scientist',
      department: 'Analytics',
      location: 'Boston, MA',
      experience: '3+ years',
      type: 'Full-time',
      description: 'Build machine learning models and analyze complex datasets to drive business insights and product improvements.',
      skills: ['Python', 'ML', 'TensorFlow', 'SQL', 'Pandas']
    },
    {
      id: 7,
      title: 'Product Manager',
      department: 'Product',
      location: 'San Francisco, CA',
      experience: '5+ years',
      type: 'Full-time',
      description: 'Lead product strategy and roadmap for our SaaS platform. Work cross-functionally with engineering and design teams.',
      skills: ['Product Strategy', 'Analytics', 'Communication', 'Agile', 'SQL']
    },
    {
      id: 8,
      title: 'Mobile Developer (iOS)',
      department: 'Engineering',
      location: 'Seattle, WA',
      experience: '4+ years',
      type: 'Full-time',
      description: 'Develop high-performance iOS applications using Swift. Create amazing mobile experiences for our users.',
      skills: ['Swift', 'iOS', 'Xcode', 'UI/UX', 'REST APIs']
    },
  ];

  const benefits = [
    {
      icon: '📚',
      title: 'Learning & Development',
      description: 'Continuous learning programs, conference attendance, and certification support for career growth.'
    },
    {
      icon: '💰',
      title: 'Competitive Compensation',
      description: 'Attractive salary, performance bonuses, and stock options for senior positions.'
    },
    {
      icon: '🏥',
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, gym membership, and mental wellness programs.'
    },
    {
      icon: '⏰',
      title: 'Flexible Work',
      description: 'Remote work options, flexible hours, and unlimited PTO to maintain work-life balance.'
    },
    {
      icon: '🚀',
      title: 'Career Growth',
      description: 'Clear advancement paths and mentorship programs to help you reach your goals.'
    },
    {
      icon: '👥',
      title: 'Great Team',
      description: 'Collaborative culture with team events, hackathons, and social activities.'
    },
  ];

  const departments = ['all', 'Engineering', 'Infrastructure', 'Design', 'Product', 'Analytics'];

  const filteredPositions = activeFilter === 'all' 
    ? positions 
    : positions.filter(pos => pos.department === activeFilter);

  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="careers-hero">
        <div className="careers-hero-content">
          <h1>Join Our Growing Team</h1>
          <p>Help us build the future of technology. We're looking for talented professionals who are passionate about innovation.</p>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="positions-section">
        <div className="section-header">
          <h2>Open Positions</h2>
          <p>Explore exciting career opportunities</p>
        </div>

        {/* Filter Buttons */}
        <div className="filter-container">
          {departments.map((dept) => (
            <button
              key={dept}
              className={`filter-btn ${activeFilter === dept ? 'active' : ''}`}
              onClick={() => setActiveFilter(dept)}
            >
              {dept === 'all' ? 'All Positions' : dept}
            </button>
          ))}
        </div>

        {/* Job Cards Grid */}
        <div className="jobs-grid">
          {filteredPositions.length > 0 ? (
            filteredPositions.map((position) => (
              <article key={position.id} className="job-card">
                <div className="job-header">
                  <div className="job-title-section">
                    <h3>{position.title}</h3>
                    <p className="department-tag">{position.department}</p>
                  </div>
                  <span className="job-type">{position.type}</span>
                </div>

                <div className="job-details">
                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">{position.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏳</span>
                    <span className="detail-text">{position.experience}</span>
                  </div>
                </div>

                <p className="job-description">{position.description}</p>

                <div className="skills-section">
                  <h4>Required Skills</h4>
                  <div className="skills-list">
                    {position.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <a href={`#apply-${position.id}`} className="apply-link">
                  <Button variant="primary" size="medium" className="apply-btn">
                    Apply Now →
                  </Button>
                </a>
              </article>
            ))
          ) : (
            <div className="no-results">
              <p>No positions available in this category. Please check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <Section 
        title="Why Join Us?" 
        subtitle="We offer competitive benefits and a great work environment"
        className="benefits-section"
      >
        {benefits.map((benefit, idx) => (
          <div key={idx} className="benefit-card">
            <div className="benefit-icon">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </Section>

      {/* Culture Section */}
      <section className="culture-section">
        <div className="culture-content">
          <h2>Our Culture</h2>
          <div className="culture-grid">
            <div className="culture-item">
              <h3>Innovation First</h3>
              <p>We encourage creativity and experimentation. Your ideas matter and will be heard.</p>
            </div>
            <div className="culture-item">
              <h3>Collaborative Spirit</h3>
              <p>Work with talented individuals from diverse backgrounds. Learn and grow together.</p>
            </div>
            <div className="culture-item">
              <h3>Work-Life Balance</h3>
              <p>We respect your time and personal life. Flexibility is key to our success.</p>
            </div>
            <div className="culture-item">
              <h3>Continuous Learning</h3>
              <p>Stay updated with the latest technologies and trends through training and workshops.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="careers-cta">
        <h2>Don't see a role that fits?</h2>
        <p>Send us your resume and profile. We're always interested in talented professionals.</p>
        <Button variant="secondary" size="large">Submit Your Profile</Button>
      </section>
    </div>
  );
}
