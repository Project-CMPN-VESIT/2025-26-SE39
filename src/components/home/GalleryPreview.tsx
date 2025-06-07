import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const GalleryPreview: React.FC = () => {
  const galleryImages = [
    {
      src: 'Ngo Images/Children in classroom.webp',
      alt: 'Children in a classroom',
      category: 'Education'
    },
    {
      src: 'Ngo Images/Women empowerment.webp',
      alt: 'Women in skill development workshop',
      category: 'Women Empowerment'
    },
    {
      src: 'Ngo Images/IMG-20250526-WA0014.webp',
      alt: 'Toy distribution',
      category: 'Kids',
    },
    {
      src: 'Ngo Images/Cleanliness Gallery.webp',
      alt: 'Cleanliness',
      category: 'Environment'
    },
    {
      src: 'Ngo Images/IMG-20250525-WA0035.webp',
      alt: 'Outdoor trip',
      category: 'Trip',
    },
    {
      src: 'Ngo Images/IMG-20250525-WA0003.webp',
      alt: 'Food distribution',
      category: 'Class',
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section className="section bg-primary-50 overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-primary-600 mb-3">Our Gallery</h2>
            <p className="text-neutral-600 max-w-2xl">
              Images that tell the story of our journey, our impact, and the communities we serve.
            </p>
          </div>
          <Link 
            to="/gallery" 
            className="inline-flex items-center mt-4 md:mt-0 text-primary-600 font-medium hover:text-primary-700"
          >
            <Camera className="mr-2" size={18} />
            View Full Gallery
          </Link>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {galleryImages.map((image, index) => (
            <motion.div 
              key={index} 
              className="relative group overflow-hidden rounded-lg"
              variants={itemVariants}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white font-medium">{image.alt}</p>
                <p className="text-white/80 text-sm">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 text-center">
          <Link to="/gallery" className="btn btn-outline border-primary-300 text-primary-600 hover:bg-primary-50">
            Explore Our Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;