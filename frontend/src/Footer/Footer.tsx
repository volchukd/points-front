import React from 'react';

import classes from './Footer.module.scss';

interface FooterProps {
  children: React.ReactNode;
}

export function Footer({ children }: FooterProps) {
  return (
    <div className={classes.footer}>
      {children}
    </div>
  );
}
