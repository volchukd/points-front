import React from 'react';

import { Menu } from '../Menu';

import classes from './Layout.module.scss';

export function Layout({ children }) {
  return (
    <div className={classes.layout}>
      {children}
      <Menu />
    </div>
  )
}
