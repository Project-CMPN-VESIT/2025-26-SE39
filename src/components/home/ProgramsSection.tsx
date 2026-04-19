import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Puzzle, Activity, Apple, Recycle, Handshake } from 'lucide-react';

const ProgramsSection: React.FC = () => {
  const programs = [
    {
      id: 'free-ambulance-seva',
      icon: (
        <img
          src="/Ngo Images/Free Ambulance Icon.svg"
          alt="Ambulance icon"
          className="h-7 w-9 object-contain"
        />
      ),
      title: 'Free Ambulance Seva',
      description: 'A new initiative to make emergency ambulance support available without financial delay for families in crisis.',
      image: 'Ngo Images/Jeevandaan2.webp',
      link: '/free-ambulance-seva',
    },
    {
      id: 'Vidyadaan',
      icon: <BookOpen className="h-6 w-6 text-primary-500" />,
      title: 'Vidyadaan',
      description: 'Providing access to quality education, school supplies, and learning support for underprivileged children.',
      image: 'Ngo Images/Vidyadaan.webp',
    },
    {
      id: 'Jeevan Daan',
      icon: <Activity className="h-6 w-6 text-primary-500" />,
      title: 'Jeevan Daan',
      description: 'Distributing nutritious meals to the hungry, homeless, and those in crisis.',
      image: 'Ngo Images/Jeevandaan1.webp',
    },
     {
      id: 'Anndaan',
      icon: <Apple className="h-6 w-6 text-primary-500" />,
      title: 'Anndaan',
      description: 'Saving lives by delivering food and aid to individuals on the verge of starvation or suffering from chronic illness.',
      image: 'Ngo Images/Annadaan03.webp',
    },
    {
      id: 'women-empowerment',
      icon: <Handshake className="h-6 w-6 text-primary-500" />,
      title: 'Women Empowerment',
      description: 'Empowering women through financial literacy, and health awareness workshops.',
      image: 'Ngo Images/Women empowerment.webp',
    },
    {
      id: 'Swachhta Seva',
      icon: <Recycle className="h-6 w-6 text-primary-500" />,
      title: 'Swachhta Seva',
      description: 'Organizing clean-up drives, hygiene education, and waste awareness for healthier communities.',
      image: 'Ngo Images/Cleanliness.webp',
    },
     {
      id: 'Toy Donation Drive',
      icon: <Puzzle className="h-6 w-6 text-primary-500" />,
      title: 'Toy Donation Drive',
      description: 'We actively conducts toy donation drives as part of its mission to support children and their education.',
       image: 'Ngo Images/Toy donation.webp',
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="section bg-neutral-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="mb-4 text-neutral-900">Our Programs</h2>
          <p className="text-neutral-600 text-lg">
            Through our diverse programs, we address the most pressing needs of communities
            across India, creating lasting impact and positive change.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {programs.map((program) => (
            <motion.div 
              key={program.id}
              className="card group h-full flex flex-col"
              variants={cardVariants}
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center mb-3">
                  {program.icon}
                  <h3 className="text-xl font-semibold ml-2">{program.title}</h3>
                </div>
                <p className="text-neutral-600 mb-4 flex-grow">{program.description}</p>
                <Link
                  to={program.link || `/programs#${program.id}`}
                  className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 group"
                >
                  Learn More
                  <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link to="/programs" className="btn btn-primary px-8">
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
