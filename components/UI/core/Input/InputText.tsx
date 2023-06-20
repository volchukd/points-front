import React, { useState } from 'react';

import  classes from './InputText.module.scss';
import cn from 'classnames';

interface Props {
  id: string;
  type: 'text' | 'email';
  placeholder: string;
  label: string;
  hasError: boolean;
  disabled: boolean;
}

export function InputText(
  {
    id,
    type,
    placeholder,
    label,
    hasError,
    disabled,
  }: Props,
) {
  const [value, setValue] = useState('');

  const inputHasValue = value !== '';

  return (
    <label
      htmlFor={id}
      className={cn(classes.input, {
        [classes.input_hasError]: hasError,
        [classes.input_disabled]: disabled,
      })}
    >

      <input
        className={classes.input__field}
        id={id}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <span
        className={cn(classes.input__label, {
          [classes.input__label_top]: inputHasValue,
          [classes.displayBlock]: inputHasValue,
        })}
      >
        {label}
      </span>

      <span
        className={cn(classes.input__placeholder, {
          [classes.displayNone]: inputHasValue,
        })}
      >
        {placeholder}
      </span>

    </label>
  );
}
