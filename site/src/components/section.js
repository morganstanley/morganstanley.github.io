import React from 'react';
import clsx from 'clsx';

export default function Section({ category, title, image, color = '', children }) {
  return (
    <section className="section">
      {image ? <img src={image} alt={title} /> : null}
      <div className={clsx('eyebrow', color)}>{category}</div>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
