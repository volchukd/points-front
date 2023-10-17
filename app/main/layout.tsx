import { PropsWithChildren } from 'react';

import { Menu } from '@/components/UI/organisms/Menu';

import classes from './layout.module.scss';

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className={classes.mainLayout}>
      <Menu />
      {children}
    </div>
  );
}
