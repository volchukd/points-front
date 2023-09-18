'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Icon24PxWithLabel } from '../../atoms/Icon24PxWithLabel';

import { MenuLayout } from './MenuLayout';
import { links } from './config';

export function Menu() {
  const pathname = usePathname();

  return (
    <MenuLayout>
      {links.map((link) => (
        <Link key={link.label} href={link.href}>
          <Icon24PxWithLabel
            iconName={link.iconName}
            label={link.label}
            color={isActive(link.href, pathname) ? 'primaryGradient' : 'gray20'}
          />
        </Link>
      ))}
    </MenuLayout>
  );
}

function isActive(linkHref: string, currentHref: string) {
  if (linkHref === '/main' && currentHref === '/main') {
    return true;
  }

  if (linkHref !== '/main' && currentHref?.startsWith(linkHref)) {
    return true;
  }

  return false;
}
