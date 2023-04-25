import React from 'react';
import cs from 'classnames';
import classes from './ActionButton.module.scss';

// eslint-disable-next-line no-shadow
export enum ActionButtonVariants {
  primary = 'actionButton_primary',
  outlinePrimary = 'actionButton_outlinePrimary'
}

// eslint-disable-next-line no-shadow
export enum ActionButtonSizes {
  sm = 'actionButton_sm',
  lg = 'actionButton_lg',
  block = 'actionButton_block'
}

interface ActionButtonProps {
  type?: 'button' | 'submit';
  variant: ActionButtonVariants;
  size: ActionButtonSizes;
  className?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  text: string;
}

export function ActionButton({
  type, variant, size, className, disabled, onClick, text,
}: ActionButtonProps) {
  return (
    <button
      type={type === 'submit' ? 'submit' : 'button'}
      className={cs(classes.actionButton, classes[variant], classes[size], className)}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}



// atoms => components
// molecules => atoms
// organism => molecules
// template => organism
// page => template