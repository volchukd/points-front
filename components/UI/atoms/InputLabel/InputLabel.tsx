import cn from 'classnames';
import React from 'react';

import classes from './InputLabel.module.scss';

interface Props {
  text: string;
  className?: string;
}

export function InputLabel({ text, className }: Props) {
  return <span className={cn(classes.inputLabel, className)}>{text}</span>;
}
