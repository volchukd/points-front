import React from 'react';

import classes from './ErrorMessage.module.scss';

interface Props {
  children: string | React.ReactNode | React.ReactNode[];
}

export function ErrorMessage({ children }: Props) {
  return (
    <div className={classes.errorMessage}>
      {children}
    </div>
  );
}
