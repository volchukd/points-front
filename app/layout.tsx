import React from 'react';
import cn from 'classnames';

import { Menu } from '@/components/Menu';

import { Inter, Roboto } from '@/styles/fonts';
import '../styles/globalCss.css';

export const metadata = {
  title: 'Points',
};

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="ru" className={cn(Inter.variable, Roboto.variable)}>
      <body>
        {children}
        <Menu />
      </body>
    </html>
  );
}
