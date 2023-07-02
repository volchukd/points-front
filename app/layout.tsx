import React from 'react';

import cx from 'clsx';

import { Menu } from '@/components/UI.old/section/Menu';
import '@/styles/global.css';
import { Inter, Roboto } from '@/styles/fonts';

export const metadata = {
  title: 'Points',
};

interface IProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: IProps) {
  return (
    <html lang="ru" className={cx(Inter.variable, Roboto.variable)}>
      <body>
        {children}
        <Menu />
      </body>
    </html>
  );
}
