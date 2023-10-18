'use client';

import { useEffect, useState } from 'react';

import { Logo } from '@/components/UI/atoms/Logo';

import classes from './MenuLayout.module.scss';

interface IProps {
  children: React.ReactNode[];
}

export function MenuLayout({ children }: IProps) {
  const [isScreenWide, setIsScreenWide] = useState<boolean>(false);

  useEffect(() => {
    setIsScreenWide(window.innerWidth > 700);

    const updateIsScreenWide = () => {
      setIsScreenWide(window.innerWidth > 700);
    };

    window.addEventListener('resize', updateIsScreenWide);

    return () => {
      window.removeEventListener('resize', updateIsScreenWide);
    };
  }, []);

  return (
    <nav className={classes.menuLayout}>
      {isScreenWide && (
        <div className={classes.menuLayout__logo}>
          <Logo />
        </div>
      )}
      <ul className={classes.menuLayout__list}>
        {children.map((child, i) => (
          <li key={i}>{child}</li> // eslint-disable-line
        ))}
      </ul>
    </nav>
  );
}
