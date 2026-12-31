import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { GalaxyProvider } from './context/GalaxyContext';
import Navbar from './components/navigation/Navbar';
import CosmicCursor from './components/common/CosmicCursor';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Wish from './pages/Wish';
import TimeCapsule from './pages/TimeCapsule';
import Greeting from './pages/Greeting';
import Celebration from './pages/Celebration';
import Story from './pages/Story';
import Developers from './pages/Developers';
import About from './pages/About';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/wish" element={<Wish />} />
        <Route path="/capsule" element={<TimeCapsule />} />
        <Route path="/greeting" element={<Greeting />} />
        <Route path="/celebration" element={<Celebration />} />
        <Route path="/story" element={<Story />} />
        <Route path="/developers" element={<Developers />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <GalaxyProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[#03030A] text-[#EEF2FF]">
          <div className="cosmic-grain" aria-hidden="true" />
          <CosmicCursor />
          <Navbar />
          <AnimatedRoutes />
        </div>
      </BrowserRouter>
    </GalaxyProvider>
  );
}
