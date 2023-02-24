import React from 'react';
import cn from 'classnames';

import classes from './Footer.module.scss';

interface FooterProps {
  children: React.ReactNode;
  classname?: string;
}

export function Footer(
  {
    children,
    classname,
  }: FooterProps,
) {
  return (
    <div className={cn(classes.footer, classname)}>
      {children}
    </div>
  );
}
