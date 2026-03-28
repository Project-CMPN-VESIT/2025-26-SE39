import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Join us', path: '/join-us' },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        <NavLink to="/" className="flex items-center">
          <div className="h-24 md:h-32 w-auto flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={isScrolled ? 'original-logo' : 'white-logo'}
                src={isScrolled ? 'Ngo Images/Logo demo.webp' : 'Ngo Images/White.webp'}
                alt="Aarna Foundation Logo"
                className="h-full w-full object-contain object-position-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onLoad={(e) => {
                  const img = e.currentTarget;
                  console.log(
                    `Loaded logo: ${img.src}, Natural dimensions: ${img.naturalWidth}px x ${img.naturalHeight}px`
                  );
                }}
                onError={(e) => {
                  console.error(`Failed to load logo: ${e.currentTarget.src}`);
                  e.currentTarget.src = 'Ngo Images/Logo demo.webp'; // Fallback to original logo if white logo fails
                }}
              />
            </AnimatePresence>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-primary-500 ${
                  isActive
                    ? 'text-primary-600'
                    : isScrolled
                    ? 'text-neutral-800'
                    : 'text-white'
                }`
              }
              end={link.path === '/'}
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink
            to="/donate"
            className="btn btn-primary"
          >
            Donate Now
          </NavLink>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-primary-500 p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white shadow-lg overflow-hidden"
          >
            <div className="container-custom py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-base font-medium px-4 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-neutral-800 hover:bg-neutral-100'
                    }`
                  }
                  end={link.path === '/'}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
              <NavLink
                to="/donate"
                className="btn btn-primary mt-4 w-full justify-center"
                onClick={() => setIsOpen(false)}
              >
                Donate Now
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;