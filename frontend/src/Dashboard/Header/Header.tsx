import React from 'react';
import { useCountry } from './useCountry';

import classes from './Header.module.scss';

export function Header() {
  const { country } = useCountry();
  return (
    <div className={classes.header}>
      <span>Ваша страна: </span>
      <span className={classes['header__item--blue']}>
        {country?.name || 'Разрешите доступ к вашему местоположению'}
      </span>
    </div>
  );
}
