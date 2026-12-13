// Tate's public contact details and social links.
// Leave a value empty ('') to hide it on the site, so no placeholder ever goes live.
export const contactInfo = {
  email: '',
  phone: '',
  location: 'Miami-Dade, Florida',
}

export const socialLinks = [
  { name: 'Instagram', url: '' },
  { name: 'Twitter', url: '' },
  { name: 'LinkedIn', url: '' },
]

// EmailJS keys come from environment variables (see .env.example).
export const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
