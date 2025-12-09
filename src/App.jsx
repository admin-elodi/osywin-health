import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from '@/pages/Home';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import AboutUs from '@/pages/AboutUs';


function App() {
  return (
    <Router>
      <Header />
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
        
        </Routes>
      <Footer />
    </Router>
  );
}

export default App;