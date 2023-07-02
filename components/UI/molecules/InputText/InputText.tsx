import cn from 'classnames';
import React, { useState } from 'react';

import { InputField } from '../../atoms/InputField';
import { InputLabel } from '../../atoms/InputLabel';
import { Notification } from '../../atoms/Notification';

import classes from './InputText.module.scss';

interface IProps {
  id: string;
  type: 'text' | 'email';
  label: string;
  errorMessage: string;
  hasError: boolean;
  disabled: boolean;
  placeholder?: string;
}

export function InputText({
  id,
  type,
  placeholder,
  label,
  errorMessage,
  hasError,
  disabled,
}: IProps) {
  const [value, setValue] = useState('');

  const inputHasValue = value !== '';

  return (
    <div className={classes.wrapper}>
      <label
        htmlFor={id}
        className={cn(classes.input, {
          [classes.input_hasError]: hasError,
          [classes.input_disabled]: disabled,
        })}
      >
        <InputField
          id={id}
          className={cn(classes.input__field, {
            [classes.input__field_withValue]: inputHasValue,
          })}
          placeholder={placeholder ?? ''}
          type={type}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />

        <InputLabel
          text={label}
          className={cn(classes.input__label, {
            [classes.input__label_visible]: inputHasValue,
          })}
        />
      </label>

      {hasError && <Notification text={errorMessage} />}
    </div>
  );
}
