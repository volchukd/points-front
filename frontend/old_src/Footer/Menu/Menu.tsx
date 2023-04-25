import React from 'react';

import Link from 'next/link';

// import { MenuButton } from '../MenuButton/MenuButton';

import classes from './Menu.module.scss';

// import Icons from './icons';
import MainIcon from './icons/main.svg';
export function Menu() {
  return (
    <nav className={classes.menu}>
      <ul className={classes.menu__list}>
        <li>
          {/* <MenuButton label="Главное" icon={<icons.main />} to="/" /> */}
          <Link href='/'>
            <MainIcon />
            Главное
          </Link>
        </li>
        <li>
          {/* <MenuButton label="Страны" icon={<icons.services />} to="/services" /> */}
        </li>
        <li>
          {/* <MenuButton label="Квесты" icon={<icons.quests />} to="/quests" /> */}
        </li>
        <li>
          {/* <MenuButton label="Медиа" icon={<icons.media />} to="/media" /> */}
        </li>
        <li>
          {/* <MenuButton label="Профиль" icon={<icons.profile />} to="/profile" /> */}
        </li>
      </ul>
    </nav>
  );
}
