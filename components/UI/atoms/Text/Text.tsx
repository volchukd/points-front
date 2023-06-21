import React, { HTMLAttributes } from 'react';
import clsx from 'clsx';
import classes from './Text.module.scss';

interface Props extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'pill' | 'menu' | 'button' | 'small' | 'middle' | 'large';
}

export function Text({ variant = 'pill', children }: Props) {
  const textClasses = clsx(
    [classes.text],
    {
      [classes.text__pill]: variant === 'pill',
      [classes.text__menu]: variant === 'menu',
      [classes.text__button]: variant === 'button',
      [classes.text__small]: variant === 'small',
      [classes.text__middle]: variant === 'middle',
      [classes.text__large]: variant === 'large',
    },
  );

  return (
    <span className={textClasses}>
      {children}
    </span>
  );
}
