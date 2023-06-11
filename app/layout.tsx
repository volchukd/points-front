import React from 'react';
import cs from 'classnames';

import { Menu } from '@/components/UI.old/section/Menu';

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
    <html lang="ru" className={cs(Inter.variable, Roboto.variable)}>
      <body>
        {children}
        <Menu />
      </body>
    </html>
  );
}
