import React from 'react';
import { Outlet } from 'react-router-dom';
import { Footer, Menu } from '../Footer';

import classes from './Main.module.scss';

export function Main() {
  return (
    <div className={classes.main}>
      <Outlet />
      <Footer>
        <Menu />
      </Footer>
    </div>
  );
}
