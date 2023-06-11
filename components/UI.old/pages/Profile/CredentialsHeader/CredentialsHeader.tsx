import React from 'react';

import classes from './CredentialsHeader.module.scss';

import Foto from '../foto.svg';

export function CredentialsHeader() {
  return (
    <div className={classes.header}>
      <Foto />
      <div>
        <div className={classes.header__description}>Имя, фамилия</div>
        <div className={classes.header__name}>Ксения Малкова</div>
      </div>
    </div>
  );
}
