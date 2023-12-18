import { PropsWithChildren } from 'react';

import { Menu } from '@/components/UI/organisms/Menu';

import classes from './mainLayout.module.scss';

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className={classes.mainLayout}>
      <div className={classes.mainLayout__children}>{children}</div>
      <Menu />
    </div>
  );
}
