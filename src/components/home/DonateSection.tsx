import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Landmark, School, Utensils, Activity } from 'lucide-react';

// Preconnect to external domains (e.g., if /donate uses a payment gateway)
const PreconnectLinks = () => (
  <>
    <link rel="preconnect" href="https://aarnafoundationfinaltestwebsite.netlify.app" />
    <link rel="dns-prefetch" href="https://aarnafoundationfinaltestwebsite.netlify.app" />
  </>
);

const DonateSection: React.FC = () => {
  const donationOptions = [
    { 
      icon: <School className="h-12 w-12 text-secondary-500" />, 
      title: 'Education Program', 
      description: 'Support education initiatives for underprivileged children'
    },
    { 
      icon: <Activity className="h-12 w-12 text-secondary-500" />, 
      title: 'Healthcare Program', 
      description: 'Help provide medical services to communities in need'
    },
    { 
      icon: <Utensils className="h-12 w-12 text-secondary-500" />, 
      title: 'Nutrition Program', 
      description: 'Ensure nutritious meals for children in our care'
    },
    { 
      icon: <Landmark className="h-12 w-12 text-secondary-500" />, 
      title: 'Women Empowerment',
      description: 'Empower women through education, skill training, and health awareness',
    }
  ];

  // Simplified animation to reduce CPU usage
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.05, duration: 0.4 }
    })
  };

  return (
    <>
      <PreconnectLinks />
      <section className="section bg-neutral-100 relative overflow-hidden">
        {/* Simplified SVG background pattern */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="circles" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circles)" />
          </svg>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-block p-3 bg-secondary-100 rounded-full mb-4">
              <Heart className="h-6 w-6 text-secondary-500" />
            </div>
            <h2 className="mb-4 text-neutral-900">Make a Difference Today</h2>
            <p className="text-neutral-700 text-lg mb-8">
              Your contribution, no matter the size, can transform lives and communities.
              Choose where you'd like your donation to make an impact.
            </p>
            
            <Link to="/donate" className="btn btn-secondary px-8 py-3 text-base">
              Donate Now
            </Link>
          </div>
          
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {donationOptions.map((option, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-lg p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                variants={fadeInUpVariants}
                custom={index}
              >
                <div className="flex justify-center mb-4">
                  {option.icon}
                </div>
                <h3 className="text-lg font-semibold mb-1">{option.title}</h3>
                <p className="text-neutral-600 mb-5 text-sm">{option.description}</p>
                <Link 
                  to={`/donate?fund=${option.title.toLowerCase().replace(' ', '-')}`} 
                  className="btn btn-outline w-full border-secondary-300 text-secondary-600 hover:bg-secondary-50"
                >
                  Donate
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default DonateSection;