import cs from 'classnames';
import React from 'react';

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
    <html lang="ru" className={cs(Inter.variable, Roboto.variable)}>
      <body>
        {children}
        <Menu />
      </body>
    </html>
  );
}
