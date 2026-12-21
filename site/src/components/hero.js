import React from 'react';

export default function Hero({ title, children }) {
  return (
    <div className="hero-wrapper">
      <h2>{title}</h2>
      <section className="ms-hero">
        <article className="ms-hero-content">{children}</article>
      </section>
    </div>
  );
}
