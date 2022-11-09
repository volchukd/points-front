import React from 'react';

import { MenuButton } from '../MenuButton/MenuButton';

import classes from './Menu.module.scss';

import icons from './icons';

export function Menu() {
  return (
    <nav className={classes.menu}>
      <ul className={classes.menu__list}>
        <li>
          <MenuButton label="Главное" icon={<icons.main />} to="/" />
        </li>
        <li>
          <MenuButton label="Услуги" icon={<icons.services />} to="/services" />
        </li>
        <li>
          <MenuButton label="Квесты" icon={<icons.quests />} to="/quests" />
        </li>
        <li>
          <MenuButton label="Медиа" icon={<icons.media />} to="/media" />
        </li>
        <li>
          <MenuButton label="Профиль" icon={<icons.profile />} to="/profile" />
        </li>
      </ul>
    </nav>
  );
}
