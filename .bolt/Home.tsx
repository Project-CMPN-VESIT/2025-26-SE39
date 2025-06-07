import React from 'react';
import Hero from '../components/home/Hero';
import MissionSection from '../components/home/MissionSection';
import ProgramsSection from '../components/home/ProgramsSection';
import TeamSection from '../components/home/TeamSection';
import GalleryPreview from '../components/home/GalleryPreview';
import DonateSection from '../components/home/DonateSection';
import VolunteerSection from '../components/home/VolunteerSection';
import ContactSection from '../components/home/ContactSection';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <MissionSection />
      <ProgramsSection />
      <TeamSection />
      <GalleryPreview />
      <VolunteerSection />
      <DonateSection />
      <ContactSection />
    </>
  );
};

export default Home;