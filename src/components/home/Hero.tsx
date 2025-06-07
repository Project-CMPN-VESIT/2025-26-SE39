import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Preconnect to Netlify for faster image loading
const PreconnectLinks = () => (
  <>
    <link rel="preconnect" href="https://aarnafoundationfinaltestwebsite.netlify.app" />
    <link rel="dns-prefetch" href="https://aarnafoundationfinaltestwebsite.netlify.app" />
  </>
);

const Hero: React.FC = () => {
  const [isImageVisible, setIsImageVisible] = useState(false);
  const imageRef = useRef(null);

  // Intersection Observer to load the image when it enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsImageVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Simplified animations to reduce CPU usage
  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  const scrollIndicatorVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { delay: 1, duration: 0.8 } }
  };

  return (
    <>
      <PreconnectLinks />
      <div className="relative min-h-screen flex items-center">
        {/* Background image with overlay */}
        <div ref={imageRef} className="absolute inset-0 z-0">
          {isImageVisible ? (
            <picture>
              <source srcSet="/Ngo Images/IMG-20250525-WA0005.webp" type="image/webp" />
              <img
                src="/Ngo Images/IMG-20250525-WA0005.jpg"
                alt="Aarna Foundation Hero Background"
                className="w-full h-full object-cover"
                loading="lazy"
                width="1920"
                height="1080"
              />
            </picture>
          ) : (
            <div className="w-full h-full bg-neutral-200" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-neutral-900/70"></div>
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={textVariants}
              transition={{ duration: 0.6 }}
              className="text-white mb-6"
            >
              Transforming Lives Through, <br />
              <span className="text-primary-400">Education, Empowerment & Nourishment</span>
            </motion.h1>
            
            <motion.p 
              initial="hidden"
              animate="visible"
              variants={textVariants}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl"
            >
              We’re committed to uplifting underprivileged communities by providing education, empowering women, distributing food, and saving lives through our Jeevan Daan initiative.
            </motion.p>
            
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={textVariants}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link 
                to="/donate" 
                className="btn btn-primary text-base px-8 py-3"
              >
                Donate Now
              </Link>
              <Link 
                to="/programs" 
                className="btn bg-white text-primary-600 hover:bg-neutral-100 text-base px-8 py-3"
              >
                Our Programs
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scrollIndicatorVariants}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block"
        >
          <div className="flex flex-col items-center">
            <span className="text-white text-sm mb-2">Scroll to explore</span>
            <div className="w-[2px] h-12 bg-white/30 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 right-0 bottom-0 bg-white"
                initial={{ y: "-100%" }}
                animate={{ y: "100%" }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.2,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Hero;