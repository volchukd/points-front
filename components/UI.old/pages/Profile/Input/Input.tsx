import React, { useState } from 'react';
import classNames from 'classnames';

import classes from './Input.module.scss';

interface Props {
  label: string;
  className?: string;
  initialValue?: string;
  onBlur?: (value: string) => void;
  type?: 'text' | 'number' | 'tel' | 'email' | 'password';
}

export function Input({
  label,
  className,
  initialValue,
  onBlur,
  type = 'text',
}: Props) {
  const [value, setValue] = useState(initialValue);
  return (
    <div className={classNames(classes.input, className)}>
      <div className={classes.input__content}>
        <span className={classes.input__label}>{label}</span>
        <input
          type={type}
          className={classes.input__field}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={onBlur ? (e) => onBlur(e.target.value) : undefined}
        />
      </div>
    </div>
  );
}
