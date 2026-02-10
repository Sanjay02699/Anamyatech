import '../pages/PrivacyPolicy.css';

export default function PrivacyPolicy() {
  const lastUpdated = 'February 10, 2026';

  return (
    <div className="privacy-page">
      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="privacy-hero-content">
          <h1>Privacy Policy</h1>
          <p>Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="privacy-content">
        <div className="policy-container">
          {/* Quick Summary */}
          <div className="policy-intro">
            <p className="intro-text">
              IT Company ("Company," "we," "us," or "our") operates the itcompany.com website and related services. 
              This Privacy Policy explains our practices regarding the collection, use, disclosure, and safeguarding 
              of your information when you visit our website and use our services.
            </p>
            <p className="intro-text">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, 
              please do not use our Services. Your continued use of our Services following the posting of revisions 
              to this Privacy Policy means you accept and agree to the changes.
            </p>
          </div>

          {/* Section 1: Information Collection */}
          <section className="policy-section">
            <h2>1. Information We Collect</h2>

            <h3>1.1 Information You Provide Directly</h3>
            <p>
              We collect information that you voluntarily provide to us when you:
            </p>
            <ul className="policy-list">
              <li><strong>Contact Us:</strong> Fill out contact forms, send emails, or communicate with us through our website</li>
              <li><strong>Request Services:</strong> Request quotes, consultations, or information about our services</li>
              <li><strong>Create Accounts:</strong> Register for newsletters, webinars, or portal accounts</li>
              <li><strong>Purchase Services:</strong> Complete transactions or enter billing information</li>
              <li><strong>Provide Feedback:</strong> Submit surveys, testimonials, or feedback about our services</li>
            </ul>

            <p>This information may include:</p>
            <ul className="policy-list">
              <li>Name, email address, and phone number</li>
              <li>Company name, industry, and business information</li>
              <li>Mailing address and geographic location</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Job application information (if applicable)</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h3>1.2 Automatically Collected Information</h3>
            <p>
              When you visit our website, we automatically collect certain information about your device and browsing activity:
            </p>
            <ul className="policy-list">
              <li><strong>Device Information:</strong> Browser type, operating system, device type, and unique device identifiers</li>
              <li><strong>Usage Data:</strong> Pages visited, time spent on pages, clicks, scroll behavior, and referral sources</li>
              <li><strong>IP Address:</strong> Your Internet Protocol address for security and analytics purposes</li>
              <li><strong>Cookies and Similar Technologies:</strong> Information collected through cookies, web beacons, and pixel tags</li>
              <li><strong>Location Data:</strong> General geographic location based on IP address (not precise location)</li>
            </ul>

            <h3>1.3 Information from Third Parties</h3>
            <p>
              We may receive information about you from third parties, including:
            </p>
            <ul className="policy-list">
              <li>Business partners and referral sources</li>
              <li>Marketing and analytics partners</li>
              <li>Publicly available sources for business purposes</li>
              <li>Social media platforms (if you link your accounts)</li>
            </ul>
          </section>

          {/* Section 2: Use of Information */}
          <section className="policy-section">
            <h2>2. How We Use Your Information</h2>

            <p>
              We use the information we collect for various legitimate business purposes:
            </p>

            <h3>2.1 Service Delivery</h3>
            <ul className="policy-list">
              <li>Providing, maintaining, and improving our services</li>
              <li>Processing transactions and sending related information</li>
              <li>Responding to inquiries and providing customer support</li>
              <li>Delivering requested consultations and quotes</li>
            </ul>

            <h3>2.2 Communication</h3>
            <ul className="policy-list">
              <li>Sending transactional emails and notifications</li>
              <li>Responding to your requests and questions</li>
              <li>Providing updates about our services and features</li>
              <li>Sending newsletters and promotional materials (with your consent)</li>
            </ul>

            <h3>2.3 Analytics and Improvement</h3>
            <ul className="policy-list">
              <li>Analyzing user behavior and website performance</li>
              <li>Identifying trends and patterns to improve user experience</li>
              <li>Testing and optimizing website functionality</li>
              <li>Conducting research and development activities</li>
            </ul>

            <h3>2.4 Security and Compliance</h3>
            <ul className="policy-list">
              <li>Detecting, preventing, and addressing fraud and security issues</li>
              <li>Enforcing our terms of service and other agreements</li>
              <li>Complying with applicable laws and regulations</li>
              <li>Protecting the rights, privacy, and safety of our users</li>
            </ul>

            <h3>2.5 Marketing</h3>
            <ul className="policy-list">
              <li>Creating anonymized, aggregated data for marketing purposes</li>
              <li>Sending targeted marketing communications (only with consent)</li>
              <li>Conducting marketing and promotional campaigns</li>
            </ul>
          </section>

          {/* Section 3: Cookies and Similar Technologies */}
          <section className="policy-section">
            <h2>3. Cookies and Similar Technologies</h2>

            <p>
              Our website uses cookies and similar tracking technologies to enhance your browsing experience and 
              collect information about how you use our services.
            </p>

            <h3>3.1 Types of Cookies</h3>
            <ul className="policy-list">
              <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
              <li><strong>Performance Cookies:</strong> Collect information about site usage and performance</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
              <li><strong>Marketing Cookies:</strong> Track browsing activity for targeted advertising</li>
            </ul>

            <h3>3.2 Managing Cookies</h3>
            <p>
              You can control cookie settings through your browser preferences. Most browsers allow you to:
            </p>
            <ul className="policy-list">
              <li>View what cookies have been set</li>
              <li>Block cookies from specific websites</li>
              <li>Delete cookies when you close your browser</li>
              <li>Accept or reject cookies on a case-by-case basis</li>
            </ul>
            <p>
              Note that disabling certain cookies may affect website functionality. For more information about 
              cookies, visit <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer">allaboutcookies.org</a>.
            </p>

            <h3>3.3 Third-Party Analytics</h3>
            <p>
              We use third-party analytics services (such as Google Analytics) to understand how visitors use our site. 
              These services may collect information about your browsing activity. You can opt out through your browser 
              settings or by using available opt-out tools.
            </p>
          </section>

          {/* Section 4: Data Protection and Security */}
          <section className="policy-section">
            <h2>4. Data Protection and Security</h2>

            <h3>4.1 Security Measures</h3>
            <p>
              We implement comprehensive administrative, technical, and physical security measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="policy-list">
              <li>SSL/TLS encryption for data transmitted over the internet</li>
              <li>Secure servers with firewalls and intrusion detection systems</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Employee training on data protection and privacy</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Data backup and recovery procedures</li>
            </ul>

            <h3>4.2 Limitations</h3>
            <p>
              While we implement robust security measures, no method of transmission over the Internet or electronic 
              storage is 100% secure. We cannot guarantee absolute security of your information. You acknowledge and 
              accept this risk when you use our Services.
            </p>

            <h3>4.3 Data Retention</h3>
            <p>
              We retain your personal information for as long as necessary to provide our Services, comply with legal 
              obligations, and resolve disputes. The retention period depends on the context and purposes of the processing. 
              Once you request deletion of your data, we will securely delete it, except where we are required to retain it 
              for legal or business purposes.
            </p>
          </section>

          {/* Section 5: Sharing and Disclosure */}
          <section className="policy-section">
            <h2>5. Sharing and Disclosure of Information</h2>

            <h3>5.1 When We Share Information</h3>
            <p>
              We may share your information in the following circumstances:
            </p>
            <ul className="policy-list">
              <li><strong>Service Providers:</strong> With vendors and service providers who assist in our operations</li>
              <li><strong>Business Partners:</strong> With partners to deliver requested services or information</li>
              <li><strong>Legal Requirement:</strong> When required by law, court order, or government request</li>
              <li><strong>Protection:</strong> To protect our rights, privacy, safety, or property</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Aggregated Data:</strong> We may share anonymized, aggregated data without restriction</li>
            </ul>

            <h3>5.2 We Do Not Sell Your Data</h3>
            <p>
              We do not sell, rent, or lease your personal information to third parties for their direct marketing purposes.
            </p>

            <h3>5.3 Third-Party Links</h3>
            <p>
              Our website may contain links to third-party websites and services that are not operated by us. This Privacy 
              Policy does not apply to third-party services, and we are not responsible for their privacy practices. We 
              encourage you to review the privacy policies of any third-party sites before providing your information.
            </p>
          </section>

          {/* Section 6: Your Rights and Choices */}
          <section className="policy-section">
            <h2>6. Your Rights and Choices</h2>

            <h3>6.1 Privacy Rights</h3>
            <p>
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="policy-list">
              <li><strong>Access:</strong> Right to request and access your personal data</li>
              <li><strong>Correction:</strong> Right to correct inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Right to request deletion of your personal data</li>
              <li><strong>Portability:</strong> Right to receive your data in a portable format</li>
              <li><strong>Objection:</strong> Right to object to certain processing activities</li>
              <li><strong>Withdrawal of Consent:</strong> Right to withdraw previously given consent</li>
            </ul>

            <h3>6.2 Marketing Communications</h3>
            <p>
              You can opt out of receiving promotional emails and marketing communications by:
            </p>
            <ul className="policy-list">
              <li>Clicking the "Unsubscribe" link in any marketing email</li>
              <li>Contacting us with your request</li>
              <li>Updating your communication preferences in your account</li>
            </ul>
            <p>
              Please note that even if you opt out of marketing communications, we will continue to send you 
              transactional and operational emails necessary to provide our Services.
            </p>

            <h3>6.3 Do Not Track</h3>
            <p>
              Some browsers include a "Do Not Track" feature. Currently, there is no universally accepted standard for 
              recognizing Do Not Track signals, and we do not respond to Do Not Track browser signals.
            </p>
          </section>

          {/* Section 7: Children's Privacy */}
          <section className="policy-section">
            <h2>7. Children's Privacy</h2>

            <p>
              Our Services are not intended for children under the age of 13. We do not knowingly collect personal 
              information from children under 13. If we become aware that we have collected information from a child 
              under 13, we will take steps to delete such information promptly. If you believe we have collected 
              information from a child under 13, please contact us immediately.
            </p>
          </section>

          {/* Section 8: International Data Transfers */}
          <section className="policy-section">
            <h2>8. International Data Transfers</h2>

            <p>
              Your information may be transferred to, stored in, and processed in countries other than your country of 
              residence, which may have data protection laws different from your home country. By using our Services, 
              you consent to the transfer of your information to countries outside your country of residence, which may 
              have different data protection rules than your country.
            </p>
          </section>

          {/* Section 9: Contact Information */}
          <section className="policy-section">
            <h2>9. Contact Us</h2>

            <p>
              If you have questions, concerns, or requests regarding this Privacy Policy or our privacy practices, 
              please contact us:
            </p>

            <div className="contact-box">
              <p>
                <strong>IT Company</strong><br />
                123 Tech Street<br />
                Silicon Valley, CA 94025<br />
                United States
              </p>
              <p>
                <strong>Email:</strong> <a href="mailto:privacy@itcompany.com">privacy@itcompany.com</a><br />
                <strong>Phone:</strong> <a href="tel:+14155550000">+1 (415) 555-0000</a><br />
                <strong>Website:</strong> <a href="https://itcompany.com" target="_blank" rel="noopener noreferrer">www.itcompany.com</a>
              </p>
            </div>

            <p>
              We will respond to your request within 30 days or as required by applicable law.
            </p>
          </section>

          {/* Section 10: Changes to Privacy Policy */}
          <section className="policy-section">
            <h2>10. Changes to This Privacy Policy</h2>

            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, 
              legal requirements, or other factors. We will notify you of material changes by posting the updated 
              Privacy Policy on our website and updating the "Last Updated" date at the top of this document.
            </p>
            <p>
              Your continued use of our Services following the posting of revisions constitutes your acceptance of 
              the updated Privacy Policy. We encourage you to review this Privacy Policy periodically to stay informed 
              about how we protect your information.
            </p>
          </section>

          {/* Section 11: Additional Information */}
          <section className="policy-section">
            <h2>11. Additional Information</h2>

            <h3>11.1 California Privacy Rights</h3>
            <p>
              If you are a California resident, you have additional privacy rights under the California Consumer Privacy 
              Act (CCPA) and similar legislation. You may request information about our collection and use of your personal 
              information. For more details about your California privacy rights, please contact us using the information above.
            </p>

            <h3>11.2 European Privacy Rights</h3>
            <p>
              If you are located in the European Union or United Kingdom, your information is protected under the General 
              Data Protection Regulation (GDPR). You have specific rights regarding your personal data, including the right 
              to access, correct, or delete your information. Please contact us to exercise these rights.
            </p>

            <h3>11.3 Other Jurisdictions</h3>
            <p>
              If you are located in other jurisdictions with specific privacy laws, we comply with applicable regulations 
              and respect your privacy rights accordingly.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
