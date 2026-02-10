/**
 * Centralized Company Data
 * Contains all reusable constants for services, clients, jobs, team, and social links
 */

// ===== COMPANY INFO =====
export const COMPANY_INFO = {
  name: 'IT Company',
  tagline: 'Leading IT Solutions for Modern Businesses',
  description: 'We deliver cutting-edge technology solutions that transform businesses and drive innovation.',
  year_founded: 2015,
  employees: 150,
  clients: 50,
  projects_completed: 200,
  logo_icon: '⚡',
  email: 'hello@itcompany.com',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, San Francisco, CA 94105',
  business_hours: {
    weekday: '9:00 AM - 6:00 PM',
    weekend: 'Closed',
  },
};

// ===== NAVIGATION LINKS =====
export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/careers', label: 'Careers' },
  { path: '/clients', label: 'Clients' },
  { path: '/contact', label: 'Contact' },
];

// ===== FOOTER LINKS =====
export const FOOTER_QUICK_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/careers', label: 'Careers' },
  { path: '/clients', label: 'Clients' },
  { path: '/contact', label: 'Contact' },
];

export const FOOTER_LEGAL_LINKS = [
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '#terms', label: 'Terms of Service' },
  { path: '#cookies', label: 'Cookie Policy' },
  { path: '/contact', label: 'Contact Support' },
  { path: '#sitemap', label: 'Sitemap' },
];

// ===== SERVICES =====
export const SERVICES = [
  {
    id: 1,
    name: 'Web Development',
    icon: '🌐',
    description: 'Build responsive, scalable web applications with modern technologies.',
    details: 'From frontend frameworks to backend APIs, we create robust web solutions that drive business growth.',
    technologies: ['React', 'Node.js', 'Vue.js', 'Next.js'],
  },
  {
    id: 2,
    name: 'Mobile Apps',
    icon: '📱',
    description: 'Create native and cross-platform mobile applications.',
    details: 'We develop iOS and Android apps that provide seamless user experiences and deliver real business value.',
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    id: 3,
    name: 'Cloud Solutions',
    icon: '☁️',
    description: 'Migrate and manage your infrastructure on cloud platforms.',
    details: 'Secure, scalable cloud solutions that improve performance and reduce operational costs.',
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker'],
  },
  {
    id: 4,
    name: 'AI & Machine Learning',
    icon: '🤖',
    description: 'Leverage AI to automate and optimize your business processes.',
    details: 'Custom AI models and machine learning solutions that unlock insights and drive innovation.',
    technologies: ['TensorFlow', 'Python', 'PyTorch', 'Scikit-learn'],
  },
  {
    id: 5,
    name: 'Cybersecurity',
    icon: '🔒',
    description: 'Protect your assets with comprehensive security solutions.',
    details: 'We implement security best practices and conduct thorough assessments to safeguard your data.',
    technologies: ['Penetration Testing', 'SIEM', 'Encryption', 'IAM'],
  },
  {
    id: 6,
    name: 'Consulting',
    icon: '💼',
    description: 'Get expert guidance on digital transformation strategies.',
    details: 'Our consultants work with you to identify opportunities and create actionable technology roadmaps.',
    technologies: ['Strategy', 'Assessment', 'Planning', 'Implementation'],
  },
];

// ===== WHY CHOOSE US =====
export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: 'Expert Team',
    description: 'Our team consists of certified professionals with 10+ years of experience.',
    icon: '👥',
  },
  {
    id: 2,
    title: 'Proven Track Record',
    description: 'We have successfully delivered 200+ projects for clients worldwide.',
    icon: '🏆',
  },
  {
    id: 3,
    title: 'Latest Technology',
    description: 'We stay ahead of the curve with cutting-edge tools and frameworks.',
    icon: '⚙️',
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Our support team is always available to help you succeed.',
    icon: '🆘',
  },
  {
    id: 5,
    title: 'Cost Effective',
    description: 'Premium quality solutions at competitive prices without compromising.',
    icon: '💰',
  },
  {
    id: 6,
    title: 'Agile Methodology',
    description: 'Flexible, iterative development process that adapts to your needs.',
    icon: '🔄',
  },
];

// ===== FEATURED CLIENTS =====
export const FEATURED_CLIENTS = [
  {
    id: 1,
    name: 'TechCorp Inc',
    initials: 'TC',
    logo_color: '#FF6B6B',
    industry: 'Technology',
  },
  {
    id: 2,
    name: 'FinanceHub',
    initials: 'FH',
    logo_color: '#4ECDC4',
    industry: 'Finance',
  },
  {
    id: 3,
    name: 'HealthFirst',
    initials: 'HF',
    logo_color: '#95E1D3',
    industry: 'Healthcare',
  },
  {
    id: 4,
    name: 'RetailMax',
    initials: 'RM',
    logo_color: '#F38181',
    industry: 'Retail',
  },
  {
    id: 5,
    name: 'LogisticsPro',
    initials: 'LP',
    logo_color: '#AA96DA',
    industry: 'Logistics',
  },
  {
    id: 6,
    name: 'EduConnect',
    initials: 'EC',
    logo_color: '#FCBAD3',
    industry: 'Education',
  },
  {
    id: 7,
    name: 'GreenEnergy',
    initials: 'GE',
    logo_color: '#A8E6CF',
    industry: 'Energy',
  },
  {
    id: 8,
    name: 'MediaStream',
    initials: 'MS',
    logo_color: '#FFD3B6',
    industry: 'Media',
  },
];

// ===== CLIENT TESTIMONIALS =====
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'CEO, TechCorp Inc',
    company: 'TechCorp Inc',
    message:
      'The team exceeded our expectations. Their expertise and dedication transformed our digital infrastructure completely.',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'CTO, FinanceHub',
    company: 'FinanceHub',
    message:
      'Outstanding service! They delivered our project on time and within budget. Highly recommended for any tech initiative.',
    rating: 5,
    avatar: '👨‍💼',
  },
  {
    id: 3,
    name: 'Emma Davis',
    title: 'Director of Operations, HealthFirst',
    company: 'HealthFirst',
    message:
      'Working with this team was a game-changer. They understood our requirements perfectly and delivered solutions that drive real results.',
    rating: 5,
    avatar: '👩‍⚕️',
  },
  {
    id: 4,
    name: 'James Wilson',
    title: 'Product Manager, RetailMax',
    company: 'RetailMax',
    message:
      'Professional, responsive, and innovative. They helped us modernize our platform and improve customer experience significantly.',
    rating: 4,
    avatar: '👨‍💻',
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    title: 'VP Technology, LogisticsPro',
    company: 'LogisticsPro',
    message:
      'Great collaboration and technical expertise. The solutions they provided have improved our operational efficiency by 40%.',
    rating: 5,
    avatar: '👩‍🔬',
  },
  {
    id: 6,
    name: 'Robert Martinez',
    title: 'Founder, EduConnect',
    company: 'EduConnect',
    message:
      'Exceptional team with deep technical knowledge. They truly care about their clients\' success and deliver high-quality work.',
    rating: 5,
    avatar: '👨‍🎓',
  },
];

// ===== COMPANY STATISTICS =====
export const COMPANY_STATS = [
  {
    id: 1,
    label: 'Projects Completed',
    value: '200+',
    icon: '📊',
  },
  {
    id: 2,
    label: 'Happy Clients',
    value: '50+',
    icon: '😊',
  },
  {
    id: 3,
    label: 'Team Members',
    value: '150+',
    icon: '👥',
  },
  {
    id: 4,
    label: 'Years in Business',
    value: '8+',
    icon: '📅',
  },
];

// ===== JOB OPENINGS =====
export const JOB_OPENINGS = [
  {
    id: 1,
    title: 'Senior React Developer',
    department: 'Development',
    level: 'Senior',
    location: 'San Francisco, CA',
    salary_range: '$120K - $160K',
    description: 'We are looking for an experienced React developer to lead frontend development on cutting-edge projects.',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'REST & GraphQL APIs'],
    benefits: ['Health Insurance', 'Remote Work', 'Flexible Hours', 'Professional Development'],
    posted_date: '2026-01-15',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    department: 'Development',
    level: 'Mid',
    location: 'New York, NY',
    salary_range: '$90K - $130K',
    description: 'Join our team and work on full-stack web applications using modern JavaScript frameworks.',
    requirements: ['3+ years experience', 'Node.js & React', 'Database design'],
    benefits: ['Health Insurance', 'Paid Time Off', 'Stock Options', 'Learning Budget'],
    posted_date: '2026-01-20',
  },
  {
    id: 3,
    title: 'Mobile App Developer',
    department: 'Development',
    level: 'Mid',
    location: 'Remote',
    salary_range: '$85K - $125K',
    description: 'Build iOS and Android apps that serve millions of users. Work with React Native and native platforms.',
    requirements: ['3+ years mobile development', 'React Native or Flutter', 'iOS/Android fundamentals'],
    benefits: ['Fully Remote', 'Health Insurance', 'Equipment Stipend', 'Wellness Programs'],
    posted_date: '2026-01-18',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    level: 'Mid',
    location: 'Remote',
    salary_range: '$100K - $140K',
    description: 'Manage and optimize our cloud infrastructure. Work with AWS, Docker, and Kubernetes.',
    requirements: ['3+ years DevOps experience', 'AWS/Cloud platforms', 'CI/CD pipelines'],
    benefits: ['Fully Remote', 'Health Insurance', 'Professional Certifications', 'Flexible Schedules'],
    posted_date: '2026-01-22',
  },
  {
    id: 5,
    title: 'Data Scientist',
    department: 'AI/ML',
    level: 'Senior',
    location: 'Boston, MA',
    salary_range: '$130K - $180K',
    description: 'Lead machine learning initiatives and build AI solutions that drive business value.',
    requirements: ['5+ years data science', 'Python/ML frameworks', 'Statistics & modeling'],
    benefits: ['Health Insurance', 'Conference Attendance', 'Research Budget', 'Flexible Hours'],
    posted_date: '2026-01-16',
  },
  {
    id: 6,
    title: 'UI/UX Designer',
    department: 'Design',
    level: 'Mid',
    location: 'Los Angeles, CA',
    salary_range: '$80K - $120K',
    description: 'Design beautiful, intuitive user interfaces for web and mobile applications.',
    requirements: ['3+ years design experience', 'Figma/Adobe XD', 'User research & testing'],
    benefits: ['Health Insurance', 'Creative Freedom', 'Remote Days', 'Design Tools Access'],
    posted_date: '2026-01-19',
  },
  {
    id: 7,
    title: 'QA Automation Engineer',
    department: 'Quality Assurance',
    level: 'Mid',
    location: 'Chicago, IL',
    salary_range: '$80K - $115K',
    description: 'Build and maintain automated testing frameworks. Ensure quality across all products.',
    requirements: ['3+ years QA automation', 'Selenium/WebDriver', 'Test framework design'],
    benefits: ['Health Insurance', 'Paid Time Off', 'Learning Opportunities', 'Flexible Work'],
    posted_date: '2026-01-21',
  },
  {
    id: 8,
    title: 'Product Manager',
    department: 'Product',
    level: 'Senior',
    location: 'San Francisco, CA',
    salary_range: '$120K - $160K',
    description: 'Lead product strategy and development for our flagship platforms.',
    requirements: ['5+ years product management', 'Technical background', 'Data-driven mindset'],
    benefits: ['Health Insurance', 'Stock Options', 'Conference Budget', 'Executive Coaching'],
    posted_date: '2026-01-17',
  },
];

// ===== TEAM MEMBERS =====
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Alex Johnson',
    title: 'Founder & CEO',
    department: 'Leadership',
    bio: 'Visionary leader with 15+ years in tech industry. Expert in building scalable teams and delivering innovative solutions.',
    avatar: '👨‍💼',
  },
  {
    id: 2,
    name: 'Maria Garcia',
    title: 'CTO',
    department: 'Technology',
    bio: 'Experienced architect specializing in cloud infrastructure and system design. Passionate about cutting-edge technologies.',
    avatar: '👩‍💻',
  },
  {
    id: 3,
    name: 'David Lee',
    title: 'VP Engineering',
    department: 'Engineering',
    bio: 'Engineering leader focused on building high-performing teams and delivering world-class products.',
    avatar: '👨‍🔧',
  },
  {
    id: 4,
    name: 'Sarah Williams',
    title: 'Head of Design',
    department: 'Design',
    bio: 'Creative design leader committed to creating intuitive, beautiful user experiences.',
    avatar: '👩‍🎨',
  },
];

// ===== SOCIAL MEDIA LINKS =====
export const SOCIAL_LINKS = [
  {
    id: 1,
    name: 'LinkedIn',
    icon: '💼',
    url: 'https://linkedin.com/company/itcompany',
    label: 'Follow us on LinkedIn',
  },
  {
    id: 2,
    name: 'Twitter',
    icon: '𝕏',
    url: 'https://twitter.com/itcompany',
    label: 'Follow us on Twitter',
  },
  {
    id: 3,
    name: 'GitHub',
    icon: '🐙',
    url: 'https://github.com/itcompany',
    label: 'Check our GitHub',
  },
  {
    id: 4,
    name: 'Facebook',
    icon: 'f',
    url: 'https://facebook.com/itcompany',
    label: 'Like us on Facebook',
  },
];

// ===== COMPANY CULTURE =====
export const COMPANY_CULTURE = [
  {
    id: 1,
    title: 'Innovation First',
    description: 'We encourage creative thinking and embrace new technologies to solve complex problems.',
    icon: '💡',
  },
  {
    id: 2,
    title: 'Collaboration',
    description: 'We work together across teams and departments to achieve shared goals.',
    icon: '🤝',
  },
  {
    id: 3,
    title: 'Excellence',
    description: 'We strive for the highest standards in everything we do, from code to client service.',
    icon: '⭐',
  },
  {
    id: 4,
    title: 'Growth Mindset',
    description: 'We invest in continuous learning and professional development for all team members.',
    icon: '📈',
  },
  {
    id: 5,
    title: 'Work-Life Balance',
    description: 'We respect work-life balance and offer flexible work arrangements.',
    icon: '⚖️',
  },
  {
    id: 6,
    title: 'Diversity & Inclusion',
    description: 'We celebrate diversity and create an inclusive environment for everyone.',
    icon: '🌈',
  },
];

// ===== COMPANY BENEFITS =====
export const COMPANY_BENEFITS = [
  {
    id: 1,
    title: 'Health Insurance',
    description: 'Comprehensive health, dental, and vision coverage for you and your family.',
  },
  {
    id: 2,
    title: 'Flexible Work',
    description: 'Remote work options and flexible schedules to balance work and life.',
  },
  {
    id: 3,
    title: 'Professional Development',
    description: 'Training budget and conference attendance to grow your skills.',
  },
  {
    id: 4,
    title: 'Paid Time Off',
    description: 'Generous vacation and sick leave policies.',
  },
  {
    id: 5,
    title: 'Stock Options',
    description: 'Share in company success with equity compensation.',
  },
  {
    id: 6,
    title: 'Wellness Programs',
    description: 'Gym memberships, wellness activities, and mental health support.',
  },
];

// ===== COLOR SCHEME =====
export const COLOR_SCHEME = {
  primary: '#00d4ff',
  dark: '#1a1a1a',
  light: '#f9f9f9',
  accent: '#ff6b6b',
  success: '#51cf66',
  warning: '#ffd93d',
  error: '#ff6b6b',
  gray: '#aaa',
  dark_gray: '#666',
  light_gray: '#f5f5f5',
};

// ===== EXPORT ALL DATA =====
export default {
  COMPANY_INFO,
  NAV_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_LEGAL_LINKS,
  SERVICES,
  WHY_CHOOSE_US,
  FEATURED_CLIENTS,
  TESTIMONIALS,
  COMPANY_STATS,
  JOB_OPENINGS,
  TEAM_MEMBERS,
  SOCIAL_LINKS,
  COMPANY_CULTURE,
  COMPANY_BENEFITS,
  COLOR_SCHEME,
};
