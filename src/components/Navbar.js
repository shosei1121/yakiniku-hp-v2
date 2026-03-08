import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const links = [
    { to: '/', label: 'ホーム' },
    { to: '/menu', label: 'メニュー' },
    { to: '/course', label: 'コース' },
    { to: '/news', label: 'お知らせ' },
    { to: '/access', label: 'アクセス' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-fire">🔥</span>
          <div className="logo-text">
            <span className="logo-main">焼肉 炎舞</span>
            <span className="logo-sub">-ENBU-</span>
          </div>
        </Link>
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="メニュー">
          <span /><span /><span />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <Link key={l.to} to={l.to} className={location.pathname === l.to ? 'active' : ''}>{l.label}</Link>
          ))}
          <Link to="/reserve" className="nav-reserve-btn">ご予約</Link>
        </div>
      </div>
    </nav>
  );
}
