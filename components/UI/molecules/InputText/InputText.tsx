import React, { useState } from 'react';

import cx from 'clsx';

import { TInputOnChangeEvent } from '@/common/types';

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
  onChange?: (e: TInputOnChangeEvent) => void;
}

export function InputText({
  id,
  type,
  placeholder,
  label,
  errorMessage,
  hasError,
  disabled,
  onChange,
}: IProps) {
  const [value, setValue] = useState('');

  const inputHasValue = value !== '';

  return (
    <div className={classes.wrapper}>
      <label
        htmlFor={id}
        className={cx(classes.input, {
          [classes.input_hasError]: hasError,
          [classes.input_disabled]: disabled,
        })}
      >
        <InputField
          id={id}
          className={cx(classes.input__field, {
            [classes.input__field_withValue]: inputHasValue,
          })}
          placeholder={placeholder ?? ''}
          type={type}
          onChange={(e) => {
            setValue(e.target.value);
            if (onChange) {
              onChange(e);
            }
          }}
        />

        <InputLabel
          text={label}
          className={cx(classes.input__label, {
            [classes.input__label_visible]: inputHasValue,
          })}
        />
      </label>

      {hasError && <Notification text={errorMessage} iconColor="red" />}
    </div>
  );
}
