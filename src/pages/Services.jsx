import Section from '../components/Common/Section';
import Card from '../components/Common/Card';

export default function Services() {
  const serviceDetails = [
    {
      title: 'Web Development',
      description: 'Build responsive, fast, and secure web applications using cutting-edge technologies.'
    },
    {
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.'
    },
    {
      title: 'Cloud Solutions',
      description: 'AWS, Azure, and Google Cloud solutions for scalable infrastructure.'
    },
    {
      title: 'DevOps Services',
      description: 'CI/CD pipelines, infrastructure automation, and deployment strategies.'
    },
    {
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights with our analytics expertise.'
    },
    {
      title: 'Security Solutions',
      description: 'Comprehensive security audits and implementations to protect your assets.'
    },
  ];

  return (
    <div className="services-page">
      <Section 
        title="Our Services"
        subtitle="Comprehensive IT solutions for all your business needs"
      >
        {serviceDetails.map((service, index) => (
          <Card key={index} title={service.title}>
            <p>{service.description}</p>
          </Card>
        ))}
      </Section>

      <Section title="Why Choose Us">
        <Card title="Industry Expertise">
          Proven track record across finance, healthcare, retail, and more.
        </Card>
        <Card title="Cutting Edge Tech">
          We leverage the latest technologies and best practices.
        </Card>
        <Card title="24/7 Support">
          Dedicated support team available around the clock.
        </Card>
      </Section>
    </div>
  );
}
