import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const VolunteerSection: React.FC = () => {
  const volunteerBenefits = [
    'Make a tangible difference in communities',
    'Develop new skills and gain valuable experience',
    'Connect with like-minded individuals',
    'Participate in meaningful projects',
  ];

  return (
    <section className="section bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-neutral-900 mb-6">Join Our Volunteer Network</h2>
              <p className="text-neutral-700 text-lg mb-6">
                Volunteering with Aarna Foundation is an opportunity to be part of 
                meaningful change. We welcome individuals from all backgrounds who share 
                our commitment to creating a more equitable society.
              </p>
              
              <ul className="space-y-3 mb-8">
                {volunteerBenefits.map((benefit, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle className="h-5 w-5 text-primary-500 mt-1 mr-2 flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
              
              <Link 
                to="/join-us" 
                className="btn btn-primary px-8"
              >
                Become a Volunteer
              </Link>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-lg overflow-hidden"
          >
            <img 
              src="Ngo Images/Volunter.webp"
              alt="Volunteers working together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 to-transparent flex items-end p-8">
              <div className="text-white">
                <p className="text-xl font-medium mb-2">Join 50+ volunteers</p>
                <p className="text-white/80">Making a difference</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VolunteerSection;