import React from 'react';

import classes from './InputLabel.module.scss';
import cn from 'classnames';

interface Props {
  text: string;
  className?: string;
}

export function InputLabel(
  {
    text,
    className,
  }: Props,
) {
  return (
    <span className={cn(classes.inputLabel, className)}>
      {text}
    </span>
  );
}
