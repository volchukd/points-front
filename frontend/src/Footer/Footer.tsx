import React from 'react';

import classes from './Footer.module.scss';

interface FooterProps {
  children: React.ReactNode;
}

function Footer({ children }: FooterProps) {
  return (
    <div className={classes.footer}>
      {children}
    </div>
  );
}

export default Footer;
