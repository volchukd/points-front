import React from 'react';

import cx from 'clsx';

import classes from './InputLabel.module.scss';

interface IProps {
  text: string;
  className?: string;
}

export function InputLabel({ text, className }: IProps) {
  return <span className={cx(classes.inputLabel, className)}>{text}</span>;
}
