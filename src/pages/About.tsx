import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Users, User,} from 'lucide-react';

const About = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const milestones = [
    {
      year: '2013',
      title: 'Foundation Established',
      description: 'Aarna Foundation was founded with a vision to create sustainable change in underserved communities.',
    },
    {
      year: '2014',
      title: 'Registered Officially',
      description: 'Aarna Foundation was established and registered as a non-profit organization', // Update with actual milestone
    },
    {
      year: '2018',
      title: 'Started Jeevan Daan',
      description: 'In 2018 Aarna fondation started a new program called Jeevan Daan, providing essential nutritional support to individuals.', // Update with actual milestone
    },
    {
      year: '2020',
      title: 'Event',
      description: '.', // Update with actual milestone
    },
    {
      year: '2023',
      title: 'Event',
      description: '.', // Update with actual milestone
    },
    {
      year: '2024',
      title: 'Event',
      description: '.', // Update with actual milestone
    },
  ];

  const teamMembers = [
    {
      id: 'shweta-saroj',
      icon: <User className="h-10 w-10 text-primary-500" />,
      title: 'Shweta Pramod Saroj - Founder',
      description:
        'Shweta Saroj, an entrepreneur and philanthropist, founded Aarna Foundation, ABC Pre-School, and Aarna English High School. She empowers underprivileged women and children through education and support, with impactful work in rural and tribal areas like Khopoli. Her leadership drives transformative change, ensuring communities thrive with dignity and opportunity.',
      activities: [
        'Empowering widows, beggars, and waste-picking women with resources and opportunities',
        'Supporting over 750 orphan and single-parent children through education and care',
        'Promoting accessible, quality education via ABC Pre-School and Aarna English High School',
        'Driving rural and tribal development through initiatives in areas like Khopoli',
      ],
      image: 'Ngo Images/Founder image - Copy.webp',
    },
    {
      id: 'sunny-saroj',
      icon: <User className="h-10 w-10 text-primary-500" />,
      title: 'Sunny Saroj - Secretary',
      description:
        'Sunny Saroj, the Secretary of Aarna Foundation, is a visionary leader who, despite losing his eyesight, inspires hope and resilience. He champions the rights of marginalized groups, including underprivileged women, widows, and the transgender community, fostering inclusion and empowerment through education and support.',
      activities: [
        'Advocating for the rights and dignity of the transgender community',
        'Ensuring access to education and employment for underprivileged women and widows',
        'Providing emotional and social support to marginalized individuals',
        'Leading initiatives to create a more inclusive society through Aarna Foundation',
      ],
      image: '/Ngo Images/Secretory image - copy.webp',
    },
    {
      id: 'sakshi-chandna',
      icon: <User className="h-10 w-10 text-primary-500" />,
      title: 'Sakshi Chandna - Business Development Manager',
      description:
        'Sakshi Chandna, a counselling psychologist and Business Development Manager at Aarna Foundation, combines strategic insight with a passion for social good. She focuses on building partnerships to support underprivileged women and children, while mentoring volunteers to drive the foundation’s mission of holistic development.',
      activities: [
        'Collaborating with socially responsible companies to secure resources and partnerships',
        'Mentoring volunteers and interns to enhance their contributions to the foundation',
        'Supporting the education and emotional well-being of underprivileged children',
        'Promoting dignity and equal opportunities for underprivileged women',
      ],
      image: 'Ngo Images/Business Development Manager.webp',
    },
    {
      id: 'Rajesh Gulshan kwatra',
      icon: <User className="h-10 w-10 text-primary-500" />,
      title: 'Rajesh Gulshan kwatra - Member Position',
      description: 'At Aarna Foundation envisions a developed nation by providing education to the next generation and empowering women.',
      activities: [
        'Working towards the development and empowerment of socio-economically disadvantaged and vulnerable children and their families',
        'addressing poverty-linked issues',
        
      ],
      image: 'Ngo Images/user-demo.webp', // Update with actual image path
     
    },
  ];

  useEffect(() => {
  if (window.location.hash === '#leadership-team') {
    const element = document.getElementById('leadership-team');
    const navbar = document.querySelector('header'); // Select the navbar
    if (element && navbar) {
      const navbarHeight = navbar.offsetHeight || 40; // Fallback to 40px if not found
      setTimeout(() => {
        window.scrollTo({
          top: element.offsetTop - navbarHeight,
          behavior: 'smooth',
        });
      }, 100);
    }
  }
}, []);
  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-primary-600 z-0">
          <div className="absolute inset-0 bg-neutral-900/40"></div>
        </div>

        <div className="container-custom relative z-10 text-center">
          <motion.h1
            className="text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            About Aarna Foundation
          </motion.h1>

          <motion.p
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Empowering communities and transforming lives since 2010
          </motion.p>
        </div>
      </div>

      {/* Our Story */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <img
                src="Ngo Images/Logo.webp"
                alt="Aarna Foundation team"
                className="rounded-lg shadow-md w-full h-auto"
              />
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-neutral-900 mb-6">Our Story</h2>
              <p className="text-neutral-700 mb-4">
                Aarna Foundation was established in year 2013 by Shweta Pramod Saroj, with a mission to provide free education to underprivileged children in Thane. Starting with just 3 kids, the foundation now supports 30+ students and works to empower youth through education, supplies, and periodic engagement activities.
              </p>
              <p className="text-neutral-700 mb-4">
                Aarna foundation is a development organization. Its a non-government, not-for-profit and nonsectarian, non-partisan organization working for social development of underprivileged children, Orphans and their family. It’s a human-centered NGO. Aarna foundation could also be labeled as an implementing organization which designs and implements various developmental projects.
              </p>
              <p className="text-neutral-700">
                Aarna Foundation works in the field of education, initiating school reform through The School Project, and providing a supplemental education through Aarna’s center. We are also working for the women empowerment and special classes and coaching has been organized at Aarna centres to train Woman on various courses.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section bg-primary-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2
              className="mb-6 text-primary-600"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              Our Vision & Mission
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm border border-primary-100"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="bg-primary-100 p-4 rounded-full inline-block mb-4">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
              <p className="text-neutral-700">
                Aarna Foundation envisions a Developed Nation by Providing Education to Next Generation & Empowering women.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm border border-primary-100"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeIn}
            >
              <div className="bg-primary-100 p-4 rounded-full inline-block mb-4">
                <Award className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="text-neutral-700">
                Aarna Foundation’s Mission is to “work for the development & empowerment of socio-economically disadvantaged & vulnerable children and their family in India and assist them in addressing their poverty-linked issues”
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-4">Our Journey</h2>
            <p className="text-neutral-600 text-lg">
              Key milestones in our mission to create sustainable change
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200 hidden md:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-100px' }}
                  variants={fadeIn}
                >
                  <div
                    className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
                  >
                    {/* Year */}
                    <div className="md:w-1/2 flex justify-center md:justify-end">
                      <div className="flex items-center space-x-4">
                        {index % 2 !== 0 && (
                          <div className="text-right">
                            <h3 className="text-2xl font-bold text-primary-600">{milestone.year}</h3>
                            <h4 className="text-xl font-semibold">{milestone.title}</h4>
                          </div>
                        )}
                        <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-primary-500 shadow-lg">
                          <Calendar className="h-8 w-8 text-white" />
                        </div>
                        {index % 2 === 0 && (
                          <div>
                            <h3 className="text-2xl font-bold text-primary-600">{milestone.year}</h3>
                            <h4 className="text-xl font-semibold">{milestone.title}</h4>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <div className="md:w-1/2">
                      <div
                        className={`bg-neutral-50 p-6 rounded-lg shadow-sm ${
                          index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                        }`}
                      >
                        <p className="text-neutral-700">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      
        

      {/* Our Team */}
      <section id="leadership-team" className="section bg-primary-50">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }} // Adjusted to ensure animation triggers
            variants={fadeIn}
          >
            <h2 className="mb-4 text-primary-600">Our Leadership Team</h2>
            <p className="text-neutral-600 text-lg">
              Meet the dedicated individuals who guide our mission and drive our impact.
            </p>
          </motion.div>

          <div className="space-y-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="grid md:grid-cols-2 gap-8 items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }} // Adjusted to ensure animation triggers
                variants={fadeIn}
              >
                {/* Text Content */}
                <div className={index % 2 === 0 ? 'md:order-1' : 'md:order-2'}>
                  <div className="flex items-center mb-4">
                    {member.icon}
                    <h3 className="ml-2 text-2xl font-semibold text-neutral-900">{member.title}</h3>
                  </div>
                  <p className="text-neutral-700 mb-4">{member.description}</p>
                  <h4 className="text-lg font-semibold text-neutral-900 mb-2">Key Contributions:</h4>
                  <ul className="list-disc pl-5 text-neutral-700 mb-4">
                    {member.activities.map((activity, idx) => (
                      <li key={idx} className="text-sm">{activity}</li>
                    ))}
                  </ul>
                
                </div>

                {/* Image */}
                <div className={index % 2 === 0 ? 'md:order-2' : 'md:order-1'}>
                  <img
                    src={member.image}
                    alt={member.title}
                    className="w-full h- rounded-lg shadow-md"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
