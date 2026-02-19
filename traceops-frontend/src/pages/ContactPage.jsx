import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { useState } from 'react';

const ContactPage = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6 relative z-10">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl mb-4 text-primary"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto"
          >
            Have questions or need support? We're here to help. Reach out to us through any of the channels below.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: '📧',
                title: 'Email Us',
                content: 'support@traceops.com',
                description: 'Send us an email anytime',
              },
              {
                icon: '📞',
                title: 'Call Us',
                content: '+91-1800-XXX-XXXX',
                description: 'Mon-Fri 9AM to 6PM IST',
              },
              {
                icon: '📍',
                title: 'Office',
                content: 'Mumbai, India',
                description: 'Visit our headquarters',
              },
            ].map((method, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-6 text-center"
              >
                <div className="text-5xl mb-4">{method.icon}</div>
                <h3 className="font-heading text-xl mb-2 text-primary">{method.title}</h3>
                <p className="text-gray-800 font-semibold mb-1">{method.content}</p>
                <p className="text-sm text-gray-600">{method.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-panel p-8"
            >
              <h2 className="font-heading text-3xl mb-6 text-primary text-center">
                Send Us a Message
              </h2>
              
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
                >
                  ✓ Thank you! Your message has been sent successfully.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-800"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-800"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-800"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-800 resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="max-w-4xl mx-auto mt-12"
          >
            <div className="glass-panel p-8">
              <h3 className="font-heading text-2xl mb-4 text-primary">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  {
                    q: 'How quickly will I receive a response?',
                    a: 'We typically respond within 24-48 hours during business days.',
                  },
                  {
                    q: 'Is TraceOps free to use?',
                    a: 'Yes, TraceOps is completely free to use for scam detection and analysis.',
                  },
                  {
                    q: 'What file formats do you support?',
                    a: 'We support audio (MP3, WAV), video (MP4, AVI), PDF documents, and images (JPG, PNG).',
                  },
                  {
                    q: 'Is my data secure?',
                    a: 'Yes, we take data privacy seriously. All uploaded files are processed securely and are not stored permanently.',
                  },
                ].map((faq, idx) => (
                  <div key={idx} className="border-b border-primary/20 pb-4 last:border-0">
                    <h4 className="font-semibold text-gray-800 mb-2">{faq.q}</h4>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-primary/20 relative z-10 mt-12">
        <div className="container mx-auto">
          <p className="text-center text-gray-600 mb-6 text-sm">
            {t('landing.footer.disclaimer')}
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="/privacy" className="text-gray-600 hover:text-primary text-sm">
              {t('landing.footer.privacy')}
            </a>
            <a href="/terms" className="text-gray-600 hover:text-primary text-sm">
              {t('landing.footer.terms')}
            </a>
            <a href="/contact" className="text-gray-600 hover:text-primary text-sm">
              {t('landing.footer.contact')}
            </a>
          </div>
          <p className="text-center text-gray-500 text-xs">
            © 2024 TraceOps. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ContactPage;
