import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import CoursePage from './pages/CoursePage';
import AccessPage from './pages/AccessPage';
import ReservePage from './pages/ReservePage';
import NewsPage from './pages/NewsPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/course" element={<CoursePage />} />
        <Route path="/access" element={<AccessPage />} />
        <Route path="/reserve" element={<ReservePage />} />
        <Route path="/news" element={<NewsPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
