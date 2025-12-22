import React, { useState } from 'react'

const ContactMe = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const socialLinks = [
    { name: 'Instagram', icon: '📷', link: '#' },
    { name: 'Twitter', icon: '🐦', link: '#' },
    { name: 'LinkedIn', icon: '💼', link: '#' },
    { name: 'Email', icon: '✉️', link: '#' }
  ];

  return (
    <section className='bg-tate-platinum min-h-[90vh] max-h-[90vh] w-[85vw] mt-4 mx-auto p-10 flex flex-col overflow-hidden'>
      {/* Header Row */}
      <div className='hero-heading-row flex flex-row justify-between items-center text-3xl font-tate-primary mb-6'>
        <h1 className='breathing-font '>Tate</h1>
        <h3 className='text-2xl'>Miami-Dade, Florida</h3>
      </div>

      {/* Section Title */}
      <div className='hero-tagline font-semibold text-3xl md:text-6xl font-tate-primary mb-6 leading-tight text-center'>
        <h1>Let's Connect</h1>
        <h2 className='text-2xl font-tate-secondary font-normal mt-2'>Get in touch for collaborations and inquiries</h2>
      </div>

      {/* Contact Content - Centered */}
      <div className='flex-1 flex items-center justify-center'>
        <div className='w-full max-w-2xl'>
          {/* Contact Form */}
          <div className='space-y-3 mb-6'>
            <div className='relative'>
              <input
                type='text'
                name='name'
                placeholder='Your Name'
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                className={`w-full px-4 py-3 bg-white border-2 transition-all duration-300 font-tate-secondary ${
                  focusedField === 'name' ? 'border-gray-800 scale-[1.01]' : 'border-gray-300'
                } focus:outline-none shadow-sm hover:shadow-md`}
              />
            </div>

            <div className='relative'>
              <input
                type='email'
                name='email'
                placeholder='Your Email'
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                className={`w-full px-4 py-3 bg-white border-2 transition-all duration-300 font-tate-secondary ${
                  focusedField === 'email' ? 'border-gray-800 scale-[1.01]' : 'border-gray-300'
                } focus:outline-none shadow-sm hover:shadow-md`}
              />
            </div>

            <div className='relative'>
              <input
                type='text'
                name='subject'
                placeholder='Subject'
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocusedField('subject')}
                onBlur={() => setFocusedField(null)}
                className={`w-full px-4 py-3 bg-white border-2 transition-all duration-300 font-tate-secondary ${
                  focusedField === 'subject' ? 'border-gray-800 scale-[1.01]' : 'border-gray-300'
                } focus:outline-none shadow-sm hover:shadow-md`}
              />
            </div>

            <div className='relative'>
              <textarea
                name='message'
                placeholder='Your Message'
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                rows='3'
                className={`w-full px-4 py-3 bg-white border-2 transition-all duration-300 font-tate-secondary resize-none ${
                  focusedField === 'message' ? 'border-gray-800 scale-[1.01]' : 'border-gray-300'
                } focus:outline-none shadow-sm hover:shadow-md`}
              />
            </div>

            <button
              onClick={handleSubmit}
              className='w-full bg-gray-800 text-white py-3 font-semibold font-tate-primary text-lg transition-all duration-300 hover:bg-black hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]'
            >
              Send Message
            </button>
          </div>

          {/* Contact Info & Social */}
          <div className='flex justify-between items-start gap-6'>
            <div className='flex-1'>
              <h3 className='text-xl font-semibold font-tate-primary mb-2'>Contact Info</h3>
              <div className='space-y-1 font-tate-secondary text-sm'>
                <div className='group cursor-pointer'>
                  <p className='transition-all duration-300 group-hover:translate-x-2'>📧 tate@creative.com</p>
                </div>
                <div className='group cursor-pointer'>
                  <p className='transition-all duration-300 group-hover:translate-x-2'>📱 +1 (305) 555-0123</p>
                </div>
                <div className='group cursor-pointer'>
                  <p className='transition-all duration-300 group-hover:translate-x-2'>📍 Miami-Dade, Florida</p>
                </div>
              </div>
            </div>

            <div className='flex-1'>
              <h3 className='text-xl font-semibold font-tate-primary mb-2'>Follow Me</h3>
              <div className='grid grid-cols-2 gap-2'>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className='bg-white border-2 border-gray-300 p-3 text-center transition-all duration-300 hover:border-gray-800 hover:scale-105 hover:shadow-lg active:scale-95 group'
                    style={{
                      animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <div className='text-xl mb-1 transition-transform duration-300 group-hover:scale-110'>{social.icon}</div>
                    <p className='font-tate-secondary text-xs'>{social.name}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  )
}

export default ContactMe