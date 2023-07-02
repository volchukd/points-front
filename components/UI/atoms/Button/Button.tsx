import React, { MouseEvent } from 'react';

import cx from 'clsx';

import { Text } from '../Text/Text';

import classes from './Button.module.scss';

type IProps = {
  text: string;
  variant?: 'primary' | 'secondary';
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  textColor?: string;
};

export function Button({
  text,
  variant = 'primary',
  textColor,
  onClick,
}: IProps) {
  const buttonClassName = cx(classes.button, {
    [classes.primary]: variant === 'primary',
    [classes.secondary]: variant === 'secondary',
  });

  return (
    <button type="button" className={buttonClassName} onClick={onClick}>
      <Text variant="button" textColor={textColor}>
        {text}
      </Text>
    </button>
  );
}
