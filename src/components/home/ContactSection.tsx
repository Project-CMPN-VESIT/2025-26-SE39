import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Send, MessageCircle,
  Facebook, Instagram, Linkedin, Youtube
} from 'lucide-react';

// Preconnect to external domains for faster DNS lookup
const PreconnectLinks = () => (
  <>
    <link rel="preconnect" href="https://www.google.com" />
    <link rel="preconnect" href="https://wa.me" />
    <link rel="dns-prefetch" href="https://www.google.com" />
    <link rel="dns-prefetch" href="https://wa.me" />
  </>
);

const ContactSection: React.FC = () => {
  const [isMapVisible, setIsMapVisible] = useState(false);
  const mapRef = useRef(null);

  // Intersection Observer to load the map when it enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const whatsappMessage = encodeURIComponent(
    'Hello Aarna Foundation, I would like to get in touch regarding your programs.'
  );
  const whatsappLink = `https://wa.me/919594096655?text=${whatsappMessage}`;

  return (
    <>
      <PreconnectLinks />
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

              {/* Social Links */}
              <div className="flex space-x-6 mt-4">
                <a href="https://www.facebook.com/aarnafoundation/" className="text-neutral-500 hover:text-primary-600 transition-colors" target="_blank" rel="noopener noreferrer">
                  <Facebook size={22} />
                </a>
                <a href="https://www.instagram.com/aarnafoundationindia/?hl=en" className="text-neutral-500 hover:text-primary-600 transition-colors" target="_blank" rel="noopener noreferrer">
                  <Instagram size={22} />
                </a>
                <a href="https://www.linkedin.com/in/aarna-foundation-1370aa177/?originalSubdomain=in" className="text-neutral-500 hover:text-primary-600 transition-colors" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={22} />
                </a>
                <a href="https://www.youtube.com/@aarnafoundation7546/featured" className="text-neutral-500 hover:text-primary-600 transition-colors" target="_blank" rel="noopener noreferrer">
                  <Youtube size={22} />
                </a>
              </div>
            </motion.div>

            {/* Right Side: Map and Address */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-neutral-50 p-6 md:p-8 rounded-lg shadow-sm"
            >
              <h3 className="text-xl font-semibold mb-4">Find Us</h3>
              <div ref={mapRef} className="mb-6 border border-neutral-200 rounded-lg overflow-hidden shadow-sm">
                {isMapVisible ? (
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.7425861570987!2d72.95339067520861!3d19.20644228202517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b90ce9a08baf%3A0xa15c51be089558d8!2sAarna%20Foundation%20NGO!5e0!3m2!1sen!2sin!4v1749327441787!5m2!1sen!2sin"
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

              <div className="flex items-start">
                <MapPin className="text-primary-500 h-6 w-6 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h4 className="text-lg font-medium mb-1">Our Location</h4>
                  <p className="text-neutral-600">
                    <a
                      href="https://www.google.com/maps/place/Aarna+Foundation+NGO/@19.2064423,72.9533907,17z"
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
    </>
  );
};

export default ContactSection;
