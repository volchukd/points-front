import React from 'react';

import classes from './subquestLayout.module.scss';

interface IProps {
  children: React.ReactNode;
}

export default function Layout({ children }: IProps) {
  return <div className={classes.subquestLayout}>{children}</div>;
}
