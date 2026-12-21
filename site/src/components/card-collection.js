import React from 'react';
import clsx from 'clsx';
import Section from './section';

export default function CardCollection({ title, description, color = 'primary', children, cols = 1 }) {
  return (
    <div className={clsx('card-collection-container', color)}>
      {description || title ? <Section title={title}>{description}</Section> : null}
      <div className={clsx('card-collection', `card-collection-cols-${cols}`)}>{children}</div>
    </div>
  );
}
