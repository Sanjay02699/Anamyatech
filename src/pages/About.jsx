import Section from '../components/Common/Section';
import Card from '../components/Common/Card';

export default function About() {
  return (
    <div className="about-page">
      <Section title="About Our Company">
        <div>
          <p>
            We are a leading IT company dedicated to delivering innovative solutions 
            that help businesses thrive in the digital age. With over a decade of experience, 
            our team has successfully completed hundreds of projects for clients across various industries.
          </p>
        </div>
      </Section>

      <Section 
        title="Our Values"
        subtitle="What drives us to excellence"
      >
        <Card title="Innovation">
          We stay at the forefront of technology, continuously exploring new solutions to solve complex problems.
        </Card>
        <Card title="Quality">
          Excellence is not an option but a standard. We deliver high-quality solutions every single time.
        </Card>
        <Card title="Customer Focus">
          Your success is our success. We work closely with clients to understand their unique needs.
        </Card>
      </Section>

      <Section 
        title="Our Team"
        subtitle="Meet the experts behind your success"
      >
        <Card title="Expert Developers">
          Full-stack developers with expertise in modern frameworks and technologies.
        </Card>
        <Card title="Strategic Consultants">
          Business strategists who understand technology and organizational goals.
        </Card>
        <Card title="Project Managers">
          Experienced managers ensuring your project stays on track and within budget.
        </Card>
      </Section>
    </div>
  );
}
