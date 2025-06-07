import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isMapVisible, setIsMapVisible] = useState(false); // State to control map visibility
  const mapRef = useRef(null); // Ref for the map container

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  // Intersection Observer to load the map when it enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect(); // Stop observing once loaded
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the map is visible
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect(); // Cleanup on unmount
  }, []);

  // WhatsApp link with a predefined message
  const whatsappMessage = encodeURIComponent(
    'Hello Aarna Foundation, I would like to get in touch regarding your programs.'
  );
  const whatsappLink = `https://wa.me/919594096655?text=${whatsappMessage}`;

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left Side: Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">Get in Touch</h2>
            <p className="text-neutral-600 text-lg mb-8">
              Have questions about our programs or want to get involved? Reach out to us. We typically respond within 24 hours.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <Mail className="text-primary-500 h-6 w-6 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h4 className="text-lg font-medium mb-1">Email Us</h4>
                  <a 
                    href="mailto:aarnafoundation01@gmail.com" 
                    className="text-neutral-600 hover:text-primary-600 transition-colors"
                  >
                    aarnafoundation01@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="text-primary-500 h-6 w-6 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h4 className="text-lg font-medium mb-1">Call Us</h4>
                  <a 
                    href="tel:+919594096655" 
                    className="text-neutral-600 hover:text-primary-600 transition-colors"
                  >
                    +91 9594096655
                  </a>
                </div>
              </div>

              {/* WhatsApp Contact */}
              <div className="flex items-start">
                <MessageCircle className="text-primary-500 h-6 w-6 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h4 className="text-lg font-medium mb-1">Message Us on WhatsApp</h4>
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-primary-600 transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Volunteer Call-to-Action */}
            <div className="mt-8">
              <h4 className="text-lg font-medium mb-2">Want to Volunteer?</h4>
              <a
                href="/volunteer" // Replace with your actual volunteer page route
                className="btn btn-primary inline-flex items-center"
              >
                Join Our Team
              </a>
            </div>
          </motion.div>
          
          {/* Right Side: Form, Map, and Address in Grey Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-neutral-50 p-6 md:p-8 rounded-lg shadow-sm"
          >
            {/* Contact Form */}
            <h3 className="text-xl font-semibold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                  aria-label="Your Name"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                  aria-label="Email Address"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                  aria-label="Your Message"
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-full flex items-center justify-center"
              >
                <Send size={18} className="mr-2" />
                Send Message
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 border-t border-neutral-200" />

            {/* Map */}
            <h3 className="text-xl font-semibold mb-4">Find Us</h3>
            <div ref={mapRef} className="mb-6 border border-neutral-200 rounded-lg overflow-hidden shadow-sm">
              {isMapVisible ? (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.0845849999997!2d72.9751473!3d19.2183309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b9c5c3e0c2f1%3A0x7f2e0b9c9f8d5e2a!2sThane%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1696118400000!5m2!1sen!2sus" // Replace with your actual embed URL
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  title="Aarna Foundation Location"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-[300px] flex items-center justify-center bg-neutral-100 text-neutral-600">
                  Map loading...
                </div>
              )}
            </div>

            {/* Address */}
            <div className="flex items-start">
              <MapPin className="text-primary-500 h-6 w-6 mt-1 flex-shrink-0" />
              <div className="ml-4">
                <h4 className="text-lg font-medium mb-1">Our Location</h4>
                <p className="text-neutral-600">
                  <a
                    href="https://maps.app.goo.gl/your-location-link" // Replace with actual Google Maps link
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-600 hover:text-primary-600 transition-colors"
                  >
                    Gulmohar Society, Shop no -1, Near Sankalp School, Opp. Aai Mata Mandir, Patilwadi, Savarkar Nagar,<br />
                    Thane (W)-400606, Maharashtra
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
