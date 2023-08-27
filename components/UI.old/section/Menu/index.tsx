'use client';

// не уверен, что этот компонент должен находиться тут
// но в будущем он будет использовать TabBar из UiKit,
// и будет организмом, так что закинул сюда

import classNames from 'classnames';
import Link from 'next/link';

import { useIsActivePath } from './hooks/useIsActivePath';

import { mainMenu } from './routers';

import classes from './Menu.module.scss';

export function Menu() {
  const isActivePath = useIsActivePath();

  return (
    <nav className={classes.menu}>
      <ul className={classes.menu__list}>
        {Object.values(mainMenu).map(({ to, label, Icon }) => (
          <li key={to}>
            <Link
              href={to}
              className={classNames(classes.menu__item, {
                [classes.menu__item_active]: isActivePath(to),
              })}
            >
              <Icon />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
