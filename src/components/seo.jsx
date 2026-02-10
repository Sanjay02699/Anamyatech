import { Helmet } from 'react-helmet-async';
import PropTypes from 'prop-types';
import { COMPANY_INFO } from '../data/companyData';

/**
 * SEO Component
 * Manages meta tags, title, description, and other SEO-critical elements
 * Uses react-helmet-async for server-side rendering compatibility
 *
 * @param {Object} props - Component props
 * @param {string} props.title - Page title (appended with company name)
 * @param {string} props.description - Meta description for search engines
 * @param {string} props.keywords - Comma-separated keywords
 * @param {string} props.image - Open Graph image URL
 * @param {string} props.url - Canonical URL
 * @param {string} props.type - Open Graph type (website, article, etc.)
 * @param {string} props.author - Article author name
 * @param {string} props.robots - Meta robots directive
 */
function SEO({
  title = 'Home',
  description = COMPANY_INFO.description,
  keywords = 'IT solutions, web development, technology consulting',
  image = null,
  url = null,
  type = 'website',
  author = COMPANY_INFO.name,
  robots = 'index, follow',
}) {
  // Construct full page title
  const fullTitle = `${title} | ${COMPANY_INFO.name}`;

  // Default image (can be updated with company logo URL)
  const ogImage = image || `${window.location.origin}/og-image.jpg`;

  // Construct canonical URL
  const canonicalUrl = url || window.location.href;

  return (
    <Helmet>
      {/* ===== Basic Meta Tags ===== */}
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={robots} />

      {/* ===== Canonical URL ===== */}
      <link rel="canonical" href={canonicalUrl} />

      {/* ===== Open Graph Meta Tags (Social Sharing) ===== */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={COMPANY_INFO.name} />

      {/* ===== Twitter Card Meta Tags ===== */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* ===== Color & Branding ===== */}
      <meta name="theme-color" content="#00d4ff" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* ===== Page Title ===== */}
      <title>{fullTitle}</title>

      {/* ===== Favicon ===== */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

      {/* ===== Preconnect to External Resources ===== */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

      {/* ===== Language Declaration ===== */}
      <html lang="en" />
    </Helmet>
  );
}

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  image: PropTypes.string,
  url: PropTypes.string,
  type: PropTypes.string,
  author: PropTypes.string,
  robots: PropTypes.string,
};

export default SEO;
