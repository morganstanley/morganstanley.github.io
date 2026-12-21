import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';

export default function ButtonLink({ href, text, align, variant = '' }) {
  return (
    <Link
      className={clsx('ms-button', {
        'align-right': align === 'right',
        outlined: variant === 'outlined',
      })}
      to={href}
    >
      {text}
    </Link>
  );
}
