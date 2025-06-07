import React from 'react';
import { motion } from 'framer-motion';
import {BookOpen, Handshake, Users, Apple } from 'lucide-react';

const MissionSection: React.FC = () => {
  

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 }
    })
  };

  return (
    <section className="section bg-white relative">
      <div className="container-custom">
        {/* Mission Statement */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2 
            className="text-primary-600 mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUpVariants}
            custom={0}
          >
            Our Mission
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-neutral-700"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUpVariants}
            custom={1}
          >
            At Aarna Foundation, we believe in the power of community-driven change. 
            Our mission is to empower vulnerable communities through sustainable 
            initiatives in education, women empowerment, and development.
          </motion.p>
        </div>

      
        
        {/* Core Values */}
        <h3 className="text-center text-2xl font-semibold text-neutral-800 mb-10">Our Core Values</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              icon: <BookOpen className="h-10 w-10 text-primary-500" />, 
              title: 'Education',
              description: 'We provide education to underprivileged and marginalized communities across India.'
            },
            { 
              icon: <Handshake className="h-10 w-10 text-primary-500" />, 
              title: 'Empowerment',
              description: 'We support women’s growth through education, skills, and health access programs.'
            },
            { 
              icon: <Apple className="h-10 w-10 text-primary-500" />, 
              title: 'Nutrition',
              description: 'We deliver meals and care to those facing illness and hunger.'
            },
            { 
              icon: <Users className="h-10 w-10 text-primary-500" />, 
              title: 'Community',
              description: 'We believe in the power of collective action and community leadership.'
            },
          ].map((value, index) => (
            <motion.div 
              key={index}
              className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUpVariants}
              custom={index}
            >
              <div className="mx-auto w-fit mb-4">{value.icon}</div>
              <h4 className="text-lg font-semibold mb-2 text-neutral-800">{value.title}</h4>
              <p className="text-neutral-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;