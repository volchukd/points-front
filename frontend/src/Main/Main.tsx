import React from 'react';

import { Dashboard } from '../Dashboard';
import { Footer, Menu } from '../Footer';

import classes from './Main.module.scss';

export function Main() {
  return (
    <div className={classes.main}>
      <Dashboard />
      <Footer>
        <Menu />
      </Footer>
    </div>
  );
}
