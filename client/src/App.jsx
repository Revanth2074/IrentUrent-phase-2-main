import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import RentalProperties from './pages/RentalProperties';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-black text-slate-100 selection:bg-[#C5A059] selection:text-black">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<RentalProperties />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
