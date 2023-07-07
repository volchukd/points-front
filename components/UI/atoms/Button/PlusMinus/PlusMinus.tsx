import React, { MouseEvent } from 'react';

import cx from 'clsx';

import classes from './PlusMinus.module.scss';

type IProps = {
  variant: 'plus' | 'minus';
  onClick?: (event: MouseEvent<HTMLInputElement>) => void;
};

export function PlusMinus({ variant, onClick }: IProps) {
  const buttonClassName = cx(classes.button, {
    [classes[variant]]: variant,
  });
  return <input type="button" onClick={onClick} className={buttonClassName} />;
}
