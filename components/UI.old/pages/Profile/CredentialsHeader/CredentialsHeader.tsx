import React from 'react';

import Foto from '../foto.svg';

import classes from './CredentialsHeader.module.scss';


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
