import React from 'react';
import Card from './card';

export { Card };

export function CardPerson({ children, ...rest }) {
  return (
    <Card type="card-person" {...rest}>
      <div className="card-person-title">{children}</div>
    </Card>
  );
}

// The Gatsby version drops `image` here; kept for parity.
export function CardProgram({ image, children, ...rest }) {
  return (
    <Card type="card-program" {...rest}>
      <div className="card-program-child">{children}</div>
    </Card>
  );
}

// The Gatsby versions of these three ignore their children; kept for parity.
export function CardStory({ children, ...rest }) {
  return <Card type="card-story" {...rest} />;
}

export function CardTheme({ children, ...rest }) {
  return <Card type="card-theme" {...rest} />;
}

export function CardBusinessDetails(props) {
  return <Card type="card-business-details" {...props} />;
}
