import React from 'react';

import cx from 'clsx';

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
      <body>{children}</body>
    </html>
  );
}
