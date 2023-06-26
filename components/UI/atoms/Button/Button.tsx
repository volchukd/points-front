import React, { MouseEvent } from 'react';
import clsx from 'clsx';
import classes from './Button.module.scss';

import { Text } from '../Text/Text';

type Props = {
  text: string;
  variant?: 'primary' | 'secondary';
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  textColor?: string;
};

export function Button({
  text, variant = 'primary', textColor, onClick,
}: Props) {
  const buttonClassName = clsx(classes.button, {
    [classes.primary]: variant === 'primary',
    [classes.secondary]: variant === 'secondary',
  });

  return (
    <button type="button" className={buttonClassName} onClick={onClick}>
      <Text variant="button" textColor={textColor}>{text}</Text>
    </button>
  );
}
