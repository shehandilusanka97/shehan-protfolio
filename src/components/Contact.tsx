'use client';
import { FontAwesomeIcon, Icons, SocialIcons  } from '@/lib/fontawesome-icons';
import { portfolioData } from '@/lib/data';
import { FormData } from '@/lib/types';
import { useState, ChangeEvent, FormEvent } from 'react';
import axios from 'axios';

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

 const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await axios.post('/api/contact', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.data.success) {
        setSubmitMessage(response.data.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitMessage(response.data.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage('An error occurred while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Let&apos;s <span className="text-gradient">Connect</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Ready to bring your vision to life? Let&apos;s discuss your next project</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start contact-container">
          <div className="w-full md:w-2/5 mb-8 md:mb-0 contact-info">
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mr-4">
                  <FontAwesomeIcon className="text-primary-400" icon={Icons.faLocationDot} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-gray-400">{portfolioData.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mr-4">
                  <FontAwesomeIcon className="text-primary-400" icon={Icons.faEnvelope} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <p className="text-gray-400">{portfolioData.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mr-4">
                  <FontAwesomeIcon className="text-primary-400" icon={Icons.faPhone} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-gray-400">{portfolioData.phone}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h4 className="font-semibold mb-4">Follow Me</h4>
              <div className="flex space-x-4">
                {portfolioData.contact_us.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.src || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 hover:bg-primary-600 transition-colors duration-300"
                  >
                    <FontAwesomeIcon icon={SocialIcons[contact.icon as keyof typeof SocialIcons]} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 glass-effect rounded-2xl p-8 contact-form">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-dark-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors duration-300"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">Your Email</label>
                  <input 
                    type="email" 
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-dark-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors duration-300"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-dark-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors duration-300"
                  placeholder="Project Inquiry"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-dark-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-primary-500 transition-colors duration-300"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-lg mb-4 ${
                  submitMessage.includes('successfully') || submitMessage.includes('sent') 
                    ? 'bg-green-500/20 border border-green-500 text-green-400' 
                    : 'bg-red-500/20 border border-red-500 text-red-400'
                }`}>
                  {submitMessage}
                </div>
              )}

              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-6 py-3 rounded-lg transition-all duration-300 transform border-glow flex items-center justify-center ${
                  isSubmitting
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 hover:scale-105'
                } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <FontAwesomeIcon icon={Icons.faSpinner} className="animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <FontAwesomeIcon icon={Icons.faPaperPlane} className="ml-2" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}