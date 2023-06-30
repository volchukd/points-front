import React from 'react';
import classNames from 'classnames';

import classes from './Button.module.scss';

// eslint-disable-next-line no-shadow
type ButtonSizes = 'sm' | 'lg' | 'block';
type ButtonVariants = 'primary' | 'outlinePrimary';

interface ButtonProps {
  type?: 'button' | 'submit';
  variant: ButtonVariants;
  size: ButtonSizes;
  className?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  text: string;
}

export function Button({
  type,
  variant,
  size,
  className,
  disabled,
  onClick,
  text,
}: ButtonProps) {
  return (
    <button
      type={type === 'submit' ? 'submit' : 'button'}
      className={classNames(
        classes.button,
        classes[`button_${variant}`],
        classes[`button_${size}`],
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
