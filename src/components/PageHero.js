import React from 'react';
import '../styles/pagehero.css';

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className="page-hero" style={{
      backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.7)), url(${image})`
    }}>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </section>
  );
}
