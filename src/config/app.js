/**
 * Application configuration
 * Simple template config following bulletproof-react principles
 */
export const appConfig = {
  name: 'Frequencii',
  description: 'Modern web template for digital solutions',
  version: '1.0.0',

  // Social media links
  social: {
    twitter: 'https://www.meshprojukti.cloud/',
    linkedin: 'https://www.meshprojukti.cloud/',
    github: 'https://www.meshprojukti.cloud/',
  },

  // Contact information
  contact: {
    email: 'support@frequencii.com',
    phone: '1-800-FREQ-APP',
  },

  // Navigation items - Home only
  navigation: {
    main: [
      { name: 'Home', href: '/' },
    ],
    auth: [],
  },

  // Branding
  branding: {
    logo: '/images/brand.svg',
    logoAlt: 'Frequencii logo',
    favicon: '/favicon.png',
  },
};

export default appConfig;