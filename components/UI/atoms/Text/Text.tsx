import clsx from 'clsx';
import React, { HTMLAttributes } from 'react';

import classes from './Text.module.scss';

interface Props extends HTMLAttributes<HTMLElement> {
  variant?: 'pill' | 'menu' | 'button' | 'small' | 'middle' | 'large';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  textColor?: string;
}

export function Text({
  variant = 'pill',
  as = 'span',
  textColor,
  children,
  ...props
}: Props) {
  const textClasses = clsx(
    [classes.text],
    {
      [classes.text__pill]: variant === 'pill',
      [classes.text__menu]: variant === 'menu',
      [classes.text__button]: variant === 'button',
      [classes.text__small]: variant === 'small',
      [classes.text__middle]: variant === 'middle',
      [classes.text__large]: variant === 'large',
      [classes.text__h1]: as === 'h1',
      [classes.text__h2]: as === 'h2',
      [classes.text__h3]: as === 'h3',
      [classes.text__h4]: as === 'h4',
    },
  );

  const style = textColor ? { color: textColor } : {};

  return React.createElement(as, { ...props, className: textClasses, style }, children);
}
