import React from 'react';
import { motion } from 'framer-motion';

const ImpactSection: React.FC = () => {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.6 }
    })
  };

  return (
    <section className="py-20 relative bg-primary-600 text-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 40 10 M 10 0 L 10 40" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="container-custom relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          custom={0}
        >
          <h2 className="mb-4">Our Impact</h2>
          <p className="text-white/90 text-lg">
            Since our founding, we've worked tirelessly to create measurable change in the lives of
            thousands across India. Here's the impact we've made together.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: '15,000+', label: 'Children Educated' },
            { value: '25,000+', label: 'Medical Consultations' },
            { value: '5,000+', label: 'Women Entrepreneurs' },
            { value: '200+', label: 'Villages Reached' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
              custom={index + 1}
            >
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">{stat.value}</p>
              <p className="text-white/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-16 bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInVariants}
          custom={6}
        >
          <blockquote className="text-lg md:text-xl font-light italic text-white/95 text-center">
            "The support from Aarna Foundation has transformed our entire village. From education for our children to healthcare and new livelihood opportunities, we've seen real change that will benefit generations to come."
            <footer className="mt-4 font-normal not-italic">
              <p className="text-white">Meena Kumari</p>
              <p className="text-white/70 text-sm">Village Leader, Rajasthan</p>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactSection;