import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    message: '',
    preferredMethod: 'email'
  });

  const [expandedFaq, setExpandedFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'general',
        message: '',
        preferredMethod: 'email'
      });
      setSubmitted(false);
    }, 3000);
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const contactMethods = [
    {
      icon: '✉️',
      title: 'Email Us',
      description: 'Send us a message anytime',
      contact: 'hello@artconnect.com',
      response: 'Response within 24 hours'
    },
    {
      icon: '📞',
      title: 'Call Us',
      description: 'Speak with our team',
      contact: '+1 (555) 123-4567',
      response: 'Available Mon-Fri, 9am-6pm'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Chat with us instantly',
      contact: 'Start a conversation',
      response: 'Available 9am-8pm daily'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      description: 'Come see our gallery',
      contact: '123 Art Street, Gallery District',
      response: 'Open Tue-Sun, 10am-6pm'
    }
  ];

  const faqData = [
    {
      question: 'How do I list my artwork for sale?',
      answer: 'Create an Artist account, go to your dashboard, and click "List New Artwork". Upload your piece details, pricing, and high-quality images. Your artwork will be live within 24 hours.'
    },
    {
      question: 'What is the commission fee?',
      answer: 'ArtConnect takes a 10% commission on successful sales. This includes transaction processing, platform hosting, and promotional support for all artworks.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Delivery times vary based on artwork type and location. Physical artworks typically take 5-7 business days. Digital artworks are available for download immediately after purchase.'
    },
    {
      question: 'Can I return artwork?',
      answer: 'Yes, we offer a 14-day return policy for physical artworks in original condition. Digital artworks are non-refundable. Contact our support team for return authorization.'
    },
    {
      question: 'How are payments processed?',
      answer: 'We accept all major credit/debit cards, digital wallets, and bank transfers. Payments are secure and encrypted. Artists receive payouts within 5-7 business days after sale.'
    },
    {
      question: 'How do I become a curator?',
      answer: 'Apply through your account settings with your portfolio and experience. Our review team evaluates applications within 3-5 days. Accepted curators get access to exhibition tools and featured placement.'
    }
  ];

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: '#' },
    { icon: '🐦', name: 'Twitter', url: '#' },
    { icon: '📷', name: 'Instagram', url: '#' },
    { icon: '💼', name: 'LinkedIn', url: '#' },
    { icon: '▶️', name: 'YouTube', url: '#' },
    { icon: '📌', name: 'Pinterest', url: '#' }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1 data-animate="fade-in-down">Get In Touch</h1>
          <p data-animate="fade-in-up">We'd love to hear from you. Whether you have questions, feedback, or want to collaborate, reach out to our team.</p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="contact-methods-section">
        <div className="contact-container">
          <div className="methods-grid">
            {contactMethods.map((method, index) => (
              <div key={index} className="contact-method-card" data-animate="fade-in-up">
                <div className="method-icon">{method.icon}</div>
                <h3>{method.title}</h3>
                <p className="method-description">{method.description}</p>
                <div className="method-contact">{method.contact}</div>
                <div className="method-response">{method.response}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="contact-container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="inquiryType">Inquiry Type *</label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="artist">Artist Inquiry</option>
                    <option value="curator">Curator Inquiry</option>
                    <option value="purchase">Purchase Question</option>
                    <option value="technical">Technical Support</option>
                    <option value="collaboration">Collaboration</option>
                  </select>
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us more about your inquiry..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <div className="form-group full-width">
                <label>Preferred Contact Method</label>
                <div className="contact-method-options">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="email"
                      checked={formData.preferredMethod === 'email'}
                      onChange={handleInputChange}
                    />
                    <span>Email</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="phone"
                      checked={formData.preferredMethod === 'phone'}
                      onChange={handleInputChange}
                    />
                    <span>Phone</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="preferredMethod"
                      value="whatsapp"
                      checked={formData.preferredMethod === 'whatsapp'}
                      onChange={handleInputChange}
                    />
                    <span>WhatsApp</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="submit-btn">
                {submitted ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="contact-container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about ArtConnect</p>
          </div>

          <div className="faq-grid">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`faq-item ${expandedFaq === index ? 'open' : ''}`}
              >
                <div
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <h4>{item.question}</h4>
                  <div className="faq-toggle">
                    {expandedFaq === index ? '−' : '+'}
                  </div>
                </div>
                <div className="faq-answer">{item.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="contact-container">
          <div className="newsletter-card">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for exclusive artworks, curator picks, and industry insights.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="social-section">
        <div className="contact-container">
          <div className="social-content">
            <h2>Follow Us</h2>
            <p>Connect with ArtConnect on social media for daily inspiration and updates</p>
            <div className="social-links">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  className="social-link"
                  title={link.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
