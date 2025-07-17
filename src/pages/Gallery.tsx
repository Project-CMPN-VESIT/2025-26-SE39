import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Play, Image, Video, Mic } from 'lucide-react';

const Gallery: React.FC = () => {
  const categories = ['All', 'Education', 'Kids', 'Women Empowerment', 'Environment', 'Trip', 'Programs', 'Podcast', 'Transgender'];
  const mediaTypes = ['All', 'Photo', 'Video', 'Podcast Image'];

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMediaType, setActiveMediaType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<{ src: string; alt: string; mediaType: string } | null>(null);

  const galleryItems = [
    {
      id: 10,
      src: 'Ngo Images/Annadaan.webp',
      alt: 'Annadaan Food Distribution',
      categories: ['Programs'],
      mediaType: 'Photo',
    },
    {
      id: 11,
      src: 'Ngo Images/Jeevan daan.png',
      alt: 'Jeevan Daan Medical Camp',
      categories: ['Programs'],
      mediaType: 'Photo',
    },
    {
      id: 12,
      src: 'Ngo Images/Vidyadaan.webp',
      alt: 'Vidyadaan Education Program',
      categories: ['Programs', 'Education'],
      mediaType: 'Photo',
    },
    {
      id: 13,
      src: 'Ngo Images/Founder podcast.webp',
      alt: 'Founders Podcast Recording',
      categories: ['Podcast'],
      mediaType: 'Podcast Image',
    },
     {
      id: 18,
      src: 'https://www.youtube.com/embed/EVOk80JgX60?si=XLWb-002hCJLxyQR', // Example video (replace with actual video URL)
      alt: 'Founders Podcast Recording',
      categories: ['Podcast'],
      mediaType: 'Video',
     },
    {
      id: 14,
      src: 'https://www.youtube.com/embed/YjwBjuhxuPk?si=jGtQA7FPIy5uYoCv', // Example video (replace with actual video URL)
      alt: 'Birthday Celebration',
      categories: ['Kids, Program'],
      mediaType: 'Video',
    },
    {
      id: 15,
      src: 'Ngo Images/Trans podcast.webp',
      alt: 'Podcast Discussion on Transgender',
      categories: ['Podcast', 'Transgender'],
      mediaType: 'Podcast Image',
    },
     {
      id: 17,
      src: 'https://www.youtube.com/embed/A-6C2ueDie8?si=shHf4bE-IL_AtfK-', // Example video (replace with actual video URL)
      alt: 'Podcast Discussion on Transgender',
      categories: ['Podcast', 'Transgender'],
      mediaType: 'Video',
    },
    {
      id: 16,
      src: 'https://www.youtube.com/embed/xVRmhVmSiQw?si=y3aKutFo_9_9dNIV', // Example video (replace with actual video URL)
      alt: 'Toy & Clothes Distribution',
      categories: ['Kids'],
      mediaType: 'Video',
    },
    {
      id: 1,
      src: 'Ngo Images/Children in classroom.webp',
      alt: 'Children in a Classroom',
      categories: ['Education', 'Kids'],
      mediaType: 'Photo',
    },
        {
      id: 22,
      src: 'Ngo Images/EmpowerHerworkshop 3.jpg',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 2,
      src: 'Ngo Images/School supplies distribution.png',
      alt: 'School Supplies Distribution',
      categories: ['Education'],
      mediaType: 'Photo',
    },
    {
      id: 3,
      src: 'Ngo Images/Women empowerment.webp',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
      {
      id: 19,
      src: 'Ngo Images/EmpowerHerworkshop 1.jpg',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 23,
      src: 'Ngo Images/EmpowerHerworkshop 5.jpg',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 4,
      src: 'Ngo Images/IMG-20250526-WA0029.webp',
      alt: 'Women Group Meeting',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 5,
      src: 'Ngo Images/IMG-20250526-WA0014.webp',
      alt: 'Toy Distribution',
      categories: ['Kids'],
      mediaType: 'Photo',
    },
    {
      id: 6,
      src: 'Ngo Images/Cleanliness Gallery.webp',
      alt: 'Cleanliness Drive',
      categories: ['Environment'],
      mediaType: 'Photo',
    },
    {
      id: 7,
      src: 'Ngo Images/Clean water.webp',
      alt: 'Clean water Project',
      categories: ['Environment'],
      mediaType: 'Photo',
    },
    {
      id: 20,
      src: 'Ngo Images/EmpowerHerworkshop 2.jpg',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 8,
      src: 'Ngo Images/clean water 2.webp',
      alt: 'Clean Water Initiative',
      categories: ['Environment'],
      mediaType: 'Photo',
    },
        {
      id: 21,
      src: 'Ngo Images/EmpowerHerworkshop 4.jpg',
      alt: 'Women Skill Development Workshop',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
    {
      id: 9,
      src: 'Ngo Images/IMG-20250525-WA0035.webp',
      alt: 'Outdoor Trip With Kids',
      categories: ['Trip', 'Kids'],
      mediaType: 'Photo',
    },
    {
      id: 23,
      src: 'Ngo Images/sample.jpg',
      alt: 'Women Skill Development samples',
      categories: ['Women Empowerment'],
      mediaType: 'Photo',
    },
  ];

  // Filter items
  const filteredItems = galleryItems.filter(item => 
    (activeCategory === 'All' || item.categories.includes(activeCategory)) &&
    (activeMediaType === 'All' || item.mediaType === activeMediaType) &&
    (searchQuery === '' || 
      item.alt.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  // Keyboard navigation for category buttons
  useEffect(() => {
    const buttons = document.querySelectorAll('.category-button');
    buttons.forEach((button, index) => {
      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveCategory(categories[index]);
        }
      });
    });
  }, []);

  // Function to render the appropriate icon based on mediaType
  const renderMediaTypeIcon = (mediaType: string) => {
    switch (mediaType) {
      case 'Photo':
        return <Image className="h-4 w-4 text-primary-600" title="Photo" />;
      case 'Video':
        return <Video className="h-4 w-4 text-primary-600" title="Video" />;
      case 'Podcast Image':
        return <Mic className="h-4 w-4 text-primary-600" title="Podcast Image" />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-cover bg-center"
             style={{backgroundImage: 'url("Ngo Images/Gallary hero.webp")'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 to-neutral-900/60"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            className="text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Photo Gallery
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            A visual journey through our programs, podcasts, and impact
          </motion.p>
        </div>
      </div>

      {/* Gallery */}
      <section className="section bg-white">
        <div className="container-custom">
          {/* Filters and Search */}
          <div className="mb-10">
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto mb-6">
              <input
                type="text"
                placeholder="Search by title or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                aria-label="Search gallery items"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`category-button px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                  aria-pressed={activeCategory === category}
                  aria-label={`Filter by ${category}`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Media Type Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {mediaTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveMediaType(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeMediaType === type
                      ? 'bg-secondary-500 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                  aria-pressed={activeMediaType === type}
                  aria-label={`Filter by ${type} media`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="card group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  {item.mediaType === 'Video' ? (
                    <div className="relative w-full h-full">
                      <iframe
                        src={item.src}
                        title={item.alt}
                        className="w-full h-full object-cover"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Play className="h-12 w-12 text-white" />
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={item.src} 
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 cursor-pointer"
                      onClick={() => setSelectedMedia({ src: item.src, alt: item.alt, mediaType: item.mediaType })}
                    />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-neutral-900 text-base">{item.alt}</h3>
                    <span className="bg-primary-100 p-1 rounded-full">
                      {renderMediaTypeIcon(item.mediaType)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {item.categories.map((category) => (
                      <span
                        key={category}
                        className="bg-neutral-100 text-neutral-700 px-2 py-1 text-xs rounded-full"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-neutral-500">No items found for the selected filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div className="relative max-w-4xl w-full p-4">
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-2 right-2 text-white hover:text-gray-300"
              aria-label="Close lightbox"
            >
              <X className="h-8 w-8" />
            </button>
            {selectedMedia.mediaType !== 'Video' ? (
              <img
                src={selectedMedia.src}
                alt={selectedMedia.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            ) : (
              <iframe
                src={selectedMedia.src}
                title={selectedMedia.alt}
                className="w-full h-[60vh]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
            <p className="text-white text-center mt-4">{selectedMedia.alt}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
