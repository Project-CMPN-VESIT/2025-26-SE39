import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Joinus from './pages//Join us';
import Donate from './pages/Donate';
import FreeAmbulanceSeva from './pages/FreeAmbulanceSeva';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="programs" element={<Programs />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="join-us" element={<Joinus />} />
        <Route path="donate" element={<Donate />} />
        <Route path="free-ambulance-seva" element={<FreeAmbulanceSeva />} />
      </Route>
    </Routes>
  );
}

export default App;
