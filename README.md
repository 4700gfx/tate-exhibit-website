# Tate Website

Portfolio site for Tate, a photographer, painter and creative from Miami-Dade, Florida.
Built with React, Vite, Tailwind CSS and GSAP.

## Run it

```
npm install
npm run dev
```

## Contact form (EmailJS)

The Contact Me form sends through [EmailJS](https://www.emailjs.com/).

1. Copy `.env.example` to `.env.local` and fill in the service ID, template ID and public key from the EmailJS dashboard.
2. Add the same three `VITE_EMAILJS_*` variables in the hosting provider's settings before deploying.
3. The template receives `from_name`, `from_email`, `reply_to`, `subject` and `message`.

Until the keys are set, the form shows a "not set up yet" message instead of sending.

## Contact details and social links

Tate's email, phone, location and social links live in `src/config/site.js`.
Anything left empty is hidden on the site.
