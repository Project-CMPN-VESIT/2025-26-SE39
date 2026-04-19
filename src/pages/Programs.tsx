import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Activity, Users, Apple, Recycle, Gift, Puzzle, Building2 } from 'lucide-react';

const Programs: React.FC = () => {
  const programs = [
    {
      id: 'free-ambulance-seva',
      icon: (
        <img
          src="/Ngo Images/Free Ambulance Icon.svg"
          alt="Ambulance icon"
          className="h-10 w-12 object-contain"
        />
      ),
      title: 'Free Ambulance Seva',
      description: 'Free Ambulance Seva is Aarna Foundation’s emergency support initiative to ensure that families can access urgent ambulance help without losing time to financial stress. The service is being built for moments when immediate transport can make all the difference, especially for people who cannot afford high private ambulance charges.',
      activities: [
        'Responding faster when families face a medical emergency',
        'Reducing delays caused by urgent fundraising during a crisis',
        'Supporting fuel, maintenance, and operational readiness through donations',
        'Making emergency transport more accessible for people with limited means',
      ],
      image: 'Ngo Images/Jeevandaan2.webp',
      link: '/free-ambulance-seva',
      ctaLabel: 'Read the Story',
    },
    {
      id: 'Vidyadaan',
      icon: <BookOpen className="h-10 w-10 text-primary-500" />,
      title: 'Vidyadaan',
      description: 'Vidyaa Daan is Aarna Foundations flagship initiative dedicated to providing free educational support to underprivileged children. Recognizing education as a transformative force, the program aims to ensure that every child, regardless of their socio-economic background, has access to quality learning opportunities.',
      activities: [
        'Providing essential school supplies.',
        'Operating multiple centers where free educational sessions are conducted.',
        'Extending educational support to over 950 children across five slum.',
        'Incorporating sessions that teach life skills.',
      ],
      image: 'Ngo Images/Vidyadaan.webp',
    },
    {
      id: 'Jeevan Daan',
      icon: <Activity className="h-10 w-10 text-primary-500" />,
      title: 'Jeevan Daan',
      description: 'Jeevan Daan is a compassionate initiative by Aarna Foundation aimed at providing essential nutritional support to individuals suffering from severe illnesses. Recognizing that proper nutrition is vital for recovery, especially for those who cannot afford it, the program ensures that patients receive the necessary dietary assistance during their treatment phases.',
      activities: [
        'Mobile health clinics reaching remote villages',
        'Regular health camps offering free check-ups and medications',
        'Health awareness and education campaigns',
        'Support for critical illness treatments'
      ],
       image: 'Ngo Images/Jeevandaan2.webp',
    },
    {
      id: 'Anndaan',
      icon: <Apple className="h-10 w-10 text-primary-500" />,
      title: 'Anndaan',
      description: 'Ann Daan is a heartfelt initiative by Aarna Foundation aimed at combating hunger by providing nutritious meals to the underprivileged. Recognizing the profound impact of food security on overall well-being, the program facilitates food donations, especially on significant occasions like the death anniversaries of loved ones, turning personal remembrances into acts of compassion.',
      activities: [
        'Organizing food distribution drives',
        'Encouraging individuals and organizations to participate in food donation',
        'We provide food for underprivileged people',
      ],
      image: 'Ngo Images/anndan02.webp',
    },
    {
      id: 'EmpowerHer',
      icon: <Users className="h-10 w-10 text-primary-500" />,
      title: 'EmpowerHer',
      description: 'EmpowerHer is one of our flagship programs aimed at providing tailoring and sewing skills to women such as widows, single mothers, rag-pickers, domestic workers, and trans women from slum and tribal areas, including the Khopoli tribal village. Spanning 3 months, the project not only trains participants in garment-making but also connects them to opportunities for self-employment, group enterprises, or work in local manufacturing units and boutiques. By the end of each training cycle, participants walk away with tangible skills, a certification, and a fully stocked sewing kit to begin their journey toward financial independence.',
      activities: [
        'Basic & advanced sewing techniques',
        'Designing ethnic wear, bags, and handcrafted accessories',
        'Garment construction and alteration',
        'Conducting awareness campaigns and workshops to educate communities',
      ],
      image: 'Ngo Images/EmpowerHer.jpg',
    },
    {
      id: 'Celebrate Events with us',
      icon: <Gift className="h-10 w-10 text-primary-500" />,
      title: 'Celebrate Events with us',
      description: 'At Aarna foundation, a Birthday celebration is one of the ways to keep yourself and others happy by celebrating with orphanage children. We welcome you to celebrate birthday with our kids and leave with them a memorable moments which keep them happy for a long time.',
      activities: [
        'You can celebrate your birthdays, children’s birthday, friend’s birthday, family special occasion and many other important events with our orphanage children in Thane.',
      ],
      image: 'Ngo Images/Bday1.webp',
    },
    {
      id: 'Swachhta Seva',
      icon: <Recycle className="h-10 w-10 text-primary-500" />,
      title: 'Swachhta Seva',
      description: 'Swachhta Seva is Aarna Foundations dedicated program aimed at promoting cleanliness, hygiene, and environmental sustainability in underserved communities. Recognizing the profound impact of a clean environment on public health and well-being, the initiative focuses on mobilizing community efforts to maintain and improve sanitation standards',
      activities: [
        'Organizing regular cleanliness campaigns in public spaces, slums, and schools',
        'Implementing systems for proper waste collection, segregation, and disposal',
      ],
      image: 'Ngo Images/Clean project2.webp',
    },
    {
      id: 'Toy Donation Drive',
      icon: <Puzzle className="h-10 w-10 text-primary-500" />,
      title: 'Toy Donation Drive',
      description: 'Aarna foundation actively conducts toy donation drives as part of its mission to support children and their education. We accept donations of gently used and new toys, and also welcome other donations like books, stationery, and school supplies.',
      activities: [
        'We actively encourage donations of toys, clothes, and essential items for children. ',
        'Hosted a distribution event at Aarna English School, spreading cheer during the holidays.',
      ],
      image: 'Ngo Images/Toy donation.webp',
    },
    {
      id: 'School Bachao',
      icon: <Building2 className="h-10 w-10 text-primary-500" />,
      title: 'School Bachao',
      description: 'Aarna foundation started “The School Bachao” to save the education of 400 Children’s by giving them the best quality education. By mid of May 2018, The school was almost completed and ready to support the social cause . The Project was at the pace of light and finally our kids was ready to fly by spreading their wings to enter a New School “Aarna English School".',
      activities: [
        'Seating for 450 children (3 kids per bench).',
        'Enable practical science education for students.',
        'Enhance learning through digital tools.',
        'Provide computer access for student learning.',
      ],
      image: 'Ngo Images/School bachao.jpg',
    },

  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-cover bg-center z-0"
             style={{backgroundImage: 'url("Ngo Images/ProgramHero.jpg")'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-neutral-900/70"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.h1 
            className="text-white mb-6 max-w-2xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Our Programs
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/90 max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
          </motion.p>
        </div>
      </div>

      {/* Programs Overview */}
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-4">Creating Lasting Change</h2>
            <p className="text-neutral-600 text-lg">
              Our programs are designed to address the root causes of poverty and inequality,
              creating sustainable solutions that empower communities to thrive.
            </p>
          </motion.div>

          {/* Individual Programs */}
          <div className="space-y-20">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                id={program.id}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-col-dense' : ''
                }`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="flex items-center mb-4">
                    {program.icon}
                    <h3 className="text-2xl font-semibold ml-3">{program.title}</h3>
                  </div>
                  <p className="text-neutral-700 mb-6">
                    {program.description}
                  </p>
                  
                  <h4 className="text-lg font-medium mb-3">Key Activities:</h4>
                  <ul className="space-y-2 mb-6">
                    {program.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        <span className="text-neutral-700">{activity}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to={program.link || '/join-us'}
                    className={program.link ? 'btn bg-red-600 text-white hover:bg-red-700' : 'btn btn-primary'}
                  >
                    {program.ctaLabel || 'Get Involved'}
                  </Link>
                </div>
                
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <motion.h2 
            className="mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Support Our Programs
          </motion.h2>
          
          <motion.p 
            className="text-white/90 text-xl max-w-3xl mx-auto mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Your contribution can help us extend the reach of our programs and create a greater impact.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link to="/donate" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3">
              Make a Donation
            </Link>
            <Link to="/join-us" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3">
              Partner With Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Programs;
