'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Icon24PxWithLabel } from '../../atoms/Icon24PxWithLabel';

import { MenuLayout } from './MenuLayout';
import { links } from './config';

import classes from './MenuLayout.module.scss';

export function Menu() {
  const pathname = usePathname();
  const textDecorationStyle = {
    textDecoration: 'none',
  };

  return (
    <MenuLayout>
      {links.map((link) => (
        <Link key={link.label} href={link.href} style={textDecorationStyle}>
          <Icon24PxWithLabel
            iconName={link.iconName}
            label={link.label}
            color={
              pathname?.startsWith(link.href) ? 'primaryGradient' : 'gray20'
            }
            className={classes.menu}
          />
        </Link>
      ))}
    </MenuLayout>
  );
}
