import React from 'react';

import MenuButton from '../MenuButton/MenuButton';

import classes from './Menu.module.scss';

import imgs from './imgs';

function Menu() {
  return (
    <nav className={classes.menu}>
      <ul>
        <li>
          <MenuButton label="Главное" img={imgs.main} to="/" />
        </li>
        <li>
          <MenuButton label="Услуги" img={imgs.services} to="/services" />
        </li>
        <li>
          <MenuButton label="Квесты" img={imgs.quests} to="/quests" />
        </li>
        <li>
          <MenuButton label="Медиа" img={imgs.media} to="/media" />
        </li>
        <li>
          <MenuButton label="Профиль" img={imgs.profile} to="/profile" />
        </li>
      </ul>
    </nav>
  );
}

export default Menu;
