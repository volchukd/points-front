import cn from 'classnames';
import React, { useState } from 'react';

import { InputField } from '../../core/InputField';
import { InputLabel } from '../../core/InputLabel';

import classes from './InputText.module.scss';


interface Props {
  id: string;
  type: 'text' | 'email';
  placeholder?: string;
  label: string;
  hasError: boolean;
  disabled: boolean;
}

export function InputText({
  id,
  type,
  placeholder,
  label,
  hasError,
  disabled,
}: Props) {
  const [value, setValue] = useState('');

  const inputHasValue = value !== '';

  console.log('test');

  return (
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
  );
}
