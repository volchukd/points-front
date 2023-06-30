import React from 'react';
import classNames from 'classnames';

import classes from './ActionButton.module.scss';

export enum ActionButtonVariants {
  primary = 'primary',
  outlinePrimary = 'outlinePrimary',
  white = 'white',
}

export enum ActionButtonSizes {
  sm = 'sm',
  lg = 'lg',
  block = 'block',
}

interface ActionButtonProps {
  text: string;
  variant: ActionButtonVariants;
  size: ActionButtonSizes;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function ActionButton({
  type,
  variant,
  size,
  className,
  disabled,
  onClick,
  text,
}: ActionButtonProps) {
  return (
    <button
      type={type === 'submit' ? 'submit' : 'button'}
      className={classNames(
        classes.actionButton,
        classes[variant],
        classes[size],
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
