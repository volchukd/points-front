import React from 'react';
import Link from 'next/link';
import { useRouter } from "next/router";

import { mainMenu } from './routers';

import classes from './Menu.module.scss';

export function Menu() {
  const router = useRouter();

  return (
    <nav className={classes.menu}>
      <ul className={classes.menu__list}>
        {Object.keys(mainMenu).map((key) => {
          const { to, label, Icon } = mainMenu[key];
          const activeLinkClassName = router.pathname == to ? classes.menu__item_active : "";
          return (
            <li key={to}>
              <Link href={to} className={`${classes.menu__item} ${activeLinkClassName}`}>
                <Icon />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  );
}
