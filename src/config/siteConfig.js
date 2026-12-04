export const siteConfig = {
  // Set VITE_ENQUIRY_ENDPOINT in .env to connect live project enquiry submissions
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || '',
  contactEmail: 'webzeno.info.com',
  whatsappNumber: '+91XXXXXXXXXX',
  officeAddress: 'Alinagar Islampur, West Bengal, India',
  socialLinks: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com',
    instagram: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com',
    x: import.meta.env.VITE_X_URL || 'https://x.com',
  },
};
