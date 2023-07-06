import React, { MouseEvent } from 'react';

import cx from 'clsx';

import { Text } from '../Text/Text';

import classes from './Button.module.scss';

type IProps = {
  text: string;
  variant?: 'primary' | 'secondary';
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  color?: 'white' | 'black' | 'gray70' | 'gray30' | 'blue' | 'red';
  disabled?: boolean;
  type: 'button' | 'submit';
};

export function Button({
  text,
  variant = 'primary',
  color = 'white',
  onClick,
  disabled,
  type = 'button',
  ...IProps
}: IProps) {
  const buttonClassName = cx(classes.button, {
    [classes[variant]]: variant,
  });

  return (
    <button
      type={type}
      className={buttonClassName}
      onClick={onClick}
      disabled={disabled}
      {...IProps}
    >
      <Text variant="button" color={color}>
        {text}
      </Text>
    </button>
  );
}
