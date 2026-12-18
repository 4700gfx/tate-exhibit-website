import React, { useState } from 'react'
import emailjs from 'emailjs-com'
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Send, LoaderCircle, Check } from 'lucide-react'
import SectionHeader from '../common/SectionHeader'
import SplitWords from '../common/SplitWords'
import { contactInfo, socialLinks, emailJsConfig } from '../../config/site'

const socialIcons = { Instagram, Twitter, LinkedIn: Linkedin }

const emptyForm = { name: '', email: '', subject: '', message: '' }

const ContactMe = () => {
  const [formData, setFormData] = useState(emptyForm)
  // idle | sending | sent | error
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (status !== 'sending') setStatus('idle')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { serviceId, templateId, publicKey } = emailJsConfig
    if (!serviceId || !templateId || !publicKey) {
      console.warn('EmailJS is not set up: add the VITE_EMAILJS_* values from .env.example')
      setErrorMessage('The contact form is not set up yet. Please try again later.')
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      )
      setFormData(emptyForm)
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS error:', err)
      setErrorMessage('Something went wrong and your message was not sent. Please try again.')
      setStatus('error')
    }
  }

  const inputClasses =
    'w-full px-4 py-3 bg-white border-2 border-gray-300 font-tate-secondary text-base shadow-sm transition-all duration-300 hover:shadow-md focus:outline-none focus:border-gray-800 focus:scale-[1.01] disabled:opacity-60'

  const visibleSocials = socialLinks.filter((social) => social.url)
  const contactRows = [
    contactInfo.email && { icon: Mail, text: contactInfo.email, href: `mailto:${contactInfo.email}` },
    contactInfo.phone && { icon: Phone, text: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^\d+]/g, '')}` },
    contactInfo.location && { icon: MapPin, text: contactInfo.location },
  ].filter(Boolean)

  const isSending = status === 'sending'

  return (
    <section className='bg-tate-platinum lg:min-h-[90vh] tall:max-h-[90vh] w-[92vw] md:w-[85vw] mt-4 mb-10 mx-auto p-5 md:p-10 flex flex-col tall:overflow-hidden'>
      <SectionHeader />

      {/* Section Title */}
      <div className='hero-tagline font-semibold text-3xl md:text-6xl font-tate-primary mb-6 leading-tight text-center'>
        <h1 data-reveal='words'><SplitWords text="Let's Connect" /></h1>
        <h2 className='text-xl md:text-2xl font-tate-secondary font-normal mt-2' data-reveal='rise'>Get in touch for collaborations and inquiries</h2>
      </div>

      {/* Contact Content - Centered */}
      <div className='flex-1 flex items-center justify-center'>
        <div className='w-full max-w-2xl'>
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className='space-y-3 mb-6' data-reveal='stagger' data-reveal-child='fade-left'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
              <label className='block'>
                <span className='sr-only'>Your name</span>
                <input
                  type='text'
                  name='name'
                  placeholder='Your Name'
                  autoComplete='name'
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSending}
                  className={inputClasses}
                />
              </label>
              <label className='block'>
                <span className='sr-only'>Your email</span>
                <input
                  type='email'
                  name='email'
                  placeholder='Your Email'
                  autoComplete='email'
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSending}
                  className={inputClasses}
                />
              </label>
            </div>

            <label className='block'>
              <span className='sr-only'>Subject</span>
              <input
                type='text'
                name='subject'
                placeholder='Subject'
                required
                value={formData.subject}
                onChange={handleChange}
                disabled={isSending}
                className={inputClasses}
              />
            </label>

            <label className='block'>
              <span className='sr-only'>Your message</span>
              <textarea
                name='message'
                placeholder='Your Message'
                required
                rows='4'
                value={formData.message}
                onChange={handleChange}
                disabled={isSending}
                className={`${inputClasses} resize-none`}
              />
            </label>

            <div>
              <button
                type='submit'
                disabled={isSending}
                className='w-full bg-gray-800 text-white py-3 font-semibold font-tate-primary text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:bg-black hover:shadow-lg active:scale-[0.98] disabled:cursor-wait disabled:hover:bg-gray-800'
              >
                {isSending ? (
                  <>
                    <LoaderCircle className='w-5 h-5 animate-spin' aria-hidden='true' />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className='w-4 h-4' aria-hidden='true' />
                  </>
                )}
              </button>
            </div>

            <div aria-live='polite' className='min-h-[1.5rem] font-tate-secondary text-base'>
              {status === 'sent' && (
                <p className='flex items-center gap-2 text-gray-900' style={{ animation: 'fadeIn 0.3s ease-out both' }}>
                  <Check className='w-4 h-4' aria-hidden='true' />
                  Thank you. Your message was sent and Tate will be in touch.
                </p>
              )}
              {status === 'error' && (
                <p className='text-red-800' role='alert'>{errorMessage}</p>
              )}
            </div>
          </form>

          {/* Contact Info & Social */}
          <div className='flex flex-col sm:flex-row justify-between items-start gap-6' data-reveal='stagger' data-reveal-child='pop'>
            <div className='flex-1'>
              <h3 className='text-xl font-semibold font-tate-primary mb-2'>Contact Info</h3>
              <ul className='space-y-2 font-tate-secondary text-base'>
                {contactRows.map((row) => {
                  const { icon: Icon, text, href } = row
                  return (
                  <li key={text}>
                    {href ? (
                      <a href={href} className='inline-flex items-center gap-2 transition-all duration-300 hover:translate-x-2 hover:text-black'>
                        <Icon className='w-4 h-4' aria-hidden='true' />
                        {text}
                      </a>
                    ) : (
                      <span className='inline-flex items-center gap-2'>
                        <Icon className='w-4 h-4' aria-hidden='true' />
                        {text}
                      </span>
                    )}
                  </li>
                  )
                })}
              </ul>
            </div>

            {visibleSocials.length > 0 && (
              <div className='flex-1 w-full'>
                <h3 className='text-xl font-semibold font-tate-primary mb-2'>Follow Me</h3>
                <div className='grid grid-cols-3 gap-2'>
                  {visibleSocials.map((social, index) => {
                    const Icon = socialIcons[social.name] || Mail
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='bg-white border-2 border-gray-300 p-3 flex flex-col items-center transition-all duration-300 hover:border-gray-800 hover:scale-105 hover:shadow-lg active:scale-95 group'
                        style={{ animation: `slideIn 0.5s ease-out ${index * 0.1}s both` }}
                      >
                        <Icon className='w-5 h-5 mb-1 transition-transform duration-300 group-hover:scale-110' aria-hidden='true' />
                        <span className='font-tate-secondary text-xs'>{social.name}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactMe
