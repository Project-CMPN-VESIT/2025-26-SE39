import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div>
            <div className="flex items-center mb-4">
              <span className="ml-2 font-display font-bold text-xl">Aarna Foundation</span>
            </div>
            <p className="text-neutral-300 mb-4">
              Empowering communities and transforming lives through education, 
              healthcare, and sustainable development initiatives across India.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/aarnafoundation/" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/aarnafoundationindia/?hl=en" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aarna-foundation-1370aa177/?originalSubdomain=in" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.youtube.com/@aarnafoundation7546/featured" className="text-neutral-300 hover:text-primary-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-neutral-300 hover:text-primary-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-300 hover:text-primary-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/programs" className="text-neutral-300 hover:text-primary-400 transition-colors">Our Programs</Link>
              </li>
              <li>
                <Link to="/gallery" className="text-neutral-300 hover:text-primary-400 transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/join-us" className="text-neutral-300 hover:text-primary-400 transition-colors">Join us</Link>
              </li>
              <li>
                <Link to="/donate" className="text-neutral-300 hover:text-primary-400 transition-colors">Donate</Link>
              </li>
              <li>
                <Link to="/free-ambulance-seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Free Ambulance Seva</Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Programs</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/free-ambulance-seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Free Ambulance Seva</Link>
              </li>
              <li>
                <Link to="/programs#Vidyadaan" className="text-neutral-300 hover:text-primary-400 transition-colors">Vidyadaan</Link>
              </li>
              <li>
                <Link to="/programs#Jeevan-Daan" className="text-neutral-300 hover:text-primary-400 transition-colors">Jeevan Daan</Link>
              </li>
              <li>
                <Link to="/programs#Anndaan" className="text-neutral-300 hover:text-primary-400 transition-colors">Ann Daan</Link>
              </li>
              <li>
                <Link to="/programs#Women-Empowerment" className="text-neutral-300 hover:text-primary-400 transition-colors">Women Empowerment</Link>
              </li>
              <li>
                <Link to="/programs#Swachhta-Seva" className="text-neutral-300 hover:text-primary-400 transition-colors">Swachhta Seva</Link>
              </li>
              <li>
                <Link to="/programs#Toy-Donation-Drive" className="text-neutral-300 hover:text-primary-400 transition-colors">Toy Donation Drive</Link>
              </li>
              <li>
                <Link to="/programs#School-Bachao" className="text-neutral-300 hover:text-primary-400 transition-colors">School Bachao</Link>
              </li>
              <li>
                <Link to="/programs#Celebrate-Your-Birthday" className="text-neutral-300 hover:text-primary-400 transition-colors">Celebrate Your Birthday</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="text-primary-500 mr-2 mt-1 flex-shrink-0" />
                <span className="text-neutral-300">
                  Gulmohar Society, Shop no -1, Near Sankalp School, Opp. Aai Mata Mandir, Patilwadi, Savarkar Nagar,<br />
                  Thane (W)-400606. Maharashtra
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-primary-500 mr-2 flex-shrink-0" />
                <a href="tel:+911234567890" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  +91 9594096655
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-primary-500 mr-2 flex-shrink-0" />
                <a href="mailto:info@aarnafoundation.org" className="text-neutral-300 hover:text-primary-400 transition-colors">
                  aarnafoundation01@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-6 text-center text-neutral-400 text-sm">
          <p>© 2025 Aarna Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
