
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Sectors from './pages/Sectors';
import Media from './pages/Media';
import Contact from './pages/Contact';
import DigitalInitiatives from './pages/DigitalInitiatives';
import Career from './pages/Career';
import Blogs from './pages/Blogs';
import SectorDetail from './pages/SectorDetail';
import Sustainability from './pages/Sustainability';
import Governance from './pages/Governance';
import Investors from './pages/Investors';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="sectors" element={<Sectors />} />
          <Route path="sectors/:id" element={<SectorDetail />} />
          <Route path="media" element={<Media />} />
          <Route path="newsroom" element={<Media />} />
          <Route path="contact" element={<Contact />} />
          <Route path="digital-initiatives" element={<DigitalInitiatives />} />
          <Route path="innovation" element={<DigitalInitiatives />} />
          <Route path="career" element={<Career />} />
          <Route path="careers" element={<Career />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="stories" element={<Blogs />} />
          <Route path="businesses" element={<Sectors />} />
          <Route path="businesses/:id" element={<SectorDetail />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="governance" element={<Governance />} />
          <Route path="investors" element={<Investors />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
