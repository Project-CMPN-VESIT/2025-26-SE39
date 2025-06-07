import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const TeamSection: React.FC = () => {
  const teamMembers = [
    {
      name: 'Shweta Pramod Saroj',
      position: 'Founder',
      image: 'Ngo Images/Founder image.webp',
      
    },
    {
      name: 'Sunny Saroj',
      position: 'Secretary',
      image: 'Ngo Images/Secretory image.webp',
     
    },
    {
      name: 'Sakshi Chandna',
      position: 'Business Development Manager',
      image: 'Ngo Images/Business Development Manager home.webp',
     
    },
    {
      name: 'Rajesh Gulshan kwatra',
      position: 'Member position',
      image: 'Ngo Images/User demo.webp',
     
    },
  ];

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 }
    })
  };

  return (
    <section className="section bg-white">
      <div className="container-custom">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUpVariants}
          custom={0}
        >
          <h2 className="mb-4 text-neutral-900">Our Leadership Team</h2>
          <p className="text-neutral-600 text-lg">
            Meet the dedicated individuals who guide our mission and drive our impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="card group"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUpVariants}
              custom={index + 1}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">{member.name}</h3>
                    <p className="text-primary-600 font-medium">{member.position}</p>
                  </div>
                  <a
            href="/about#leadership-team"
            className="inline-flex items-center text-primary-600 hover:underline"
            aria-label="Learn more about our leadership team on the About page"
          >
              <ArrowRight size={20} />
            
          </a>
                </div>
                <p className="text-neutral-600 text-sm">{}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;