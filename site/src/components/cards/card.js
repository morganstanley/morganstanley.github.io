import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';

export default function Card({ category, title, image, color, children, link, type = 'card-base' }) {
  const img = image ? <img src={image} alt={title} /> : null;
  return (
    <section className={clsx('ms-card', type)}>
      <div className="card-inner-wrapper">
        {img ? <div className="card-image">{link ? <Link to={link}>{img}</Link> : img}</div> : null}
        <div className="eyebrow-wrapper">
          <div className={clsx('eyebrow', color)}>{category}</div>
        </div>
        <h3>{link ? <Link to={link}>{title}</Link> : title}</h3>
        {children}
      </div>
    </section>
  );
}
