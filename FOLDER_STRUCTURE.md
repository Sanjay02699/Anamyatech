# IT Company Website - Folder Structure

This document describes the scalable folder structure for the IT Company website.

## Project Structure

```
src/
├── pages/                      # Page components for each route
│   ├── Home.jsx               # Home page with hero section and services
│   ├── About.jsx              # About company, values, and team
│   ├── Services.jsx           # Service offerings and details
│   ├── Careers.jsx            # Job positions and career info
│   ├── Clients.jsx            # Client portfolio and testimonials
│   ├── Contact.jsx            # Contact form and information
│   └── PrivacyPolicy.jsx      # Privacy policy page
│
├── components/                # Reusable React components
│   ├── Layout/               # Layout wrapper components
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Header.css
│   │   ├── Footer.jsx        # Footer with links
│   │   ├── Footer.css
│   │   ├── Layout.jsx        # Main layout wrapper
│   │   └── Layout.css
│   │
│   ├── Common/               # Reusable components across pages
│   │   ├── Button.jsx        # Customizable button component
│   │   ├── Button.css
│   │   ├── Card.jsx          # Card component for content
│   │   ├── Card.css
│   │   ├── Section.jsx       # Section wrapper component
│   │   └── Section.css
│   │
│   ├── Home/                 # Home page specific components
│   ├── About/                # About page specific components
│   ├── Services/             # Services page specific components
│   ├── Careers/              # Careers page specific components
│   ├── Clients/              # Clients page specific components
│   └── Contact/              # Contact page specific components
│
├── styles/                    # Global styles and CSS variables
│   ├── variables.css         # CSS custom properties
│   └── common.css            # Global utility styles
│
├── hooks/                     # Custom React hooks
│   └── (placeholder for future hooks)
│
├── utils/                     # Utility functions and helpers
│   ├── helpers.js            # Common helper functions
│   └── (placeholder for more utilities)
│
├── constants/                 # Application constants
│   └── config.js             # Navigation, contact info, etc.
│
├── assets/                    # Static assets
│   ├── images/               # Image files
│   └── icons/                # Icon files
│
├── App.jsx                    # Main App component with routing
├── App.css                    # App-level styles
├── main.jsx                   # React DOM mount point
├── index.css                  # Base styles
└── ...
```

## Component Architecture

### Layout Components

- **Header**: Sticky navigation with responsive mobile menu
- **Footer**: Footer with company info and links
- **Layout**: Wrapper component that contains Header, main content, and Footer

### Common Components

- **Button**: Customizable button with variants (primary, secondary) and sizes (small, medium, large)
- **Card**: Reusable card component for content display with optional image
- **Section**: Section wrapper with title, subtitle, and grid layout

### Page Components

Each page is organized with its own folder for page-specific components:
- **Home**: Hero section, services overview, CTA
- **About**: Company info, values, team
- **Services**: Detailed service offerings
- **Careers**: Job listings and benefits
- **Clients**: Portfolio and testimonials
- **Contact**: Contact form and information
- **PrivacyPolicy**: Privacy policy content

## Routing

The app uses React Router for navigation:
- `/` - Home
- `/about` - About
- `/services` - Services
- `/careers` - Careers
- `/clients` - Clients
- `/contact` - Contact
- `/privacy-policy` - Privacy Policy

## Color Scheme

- **Primary Color**: #00d4ff (Cyan)
- **Dark Background**: #1a1a1a
- **Text Color**: #1a1a1a
- **Light Background**: #f9f9f9

## Responsive Design

All components are mobile-responsive with breakpoints at:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## How to Add New Features

### Adding a New Page

1. Create a new component in `src/pages/PageName.jsx`
2. Add the page to the routing in `App.jsx`
3. Update the navigation links in `src/constants/config.js`
4. Create page-specific components in `src/components/PageName/` if needed

### Adding Reusable Components

1. Create the component in `src/components/Common/ComponentName.jsx`
2. Create corresponding CSS file `src/components/Common/ComponentName.css`
3. Document props and usage

### Adding Utility Functions

1. Add functions to `src/utils/helpers.js` or create new files as needed
2. Export from `src/utils/` for easy importing

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Future Enhancements

- Add custom hooks in `src/hooks/`
- Create additional page-specific components
- Add form validation utilities
- Implement API integration
- Add state management (Context API or Redux)
- Add testing configuration
