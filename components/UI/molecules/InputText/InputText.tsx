import React, { useState } from 'react';

import cx from 'clsx';

import { InputField } from '../../atoms/InputField';
import { InputWrapper } from '../InputWrapper/InputWrapper';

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
    <InputWrapper
      label={label}
      id={id}
      inputHasValue={inputHasValue}
      errorMessage={errorMessage}
      hasError={hasError}
      disabled={disabled}
    >
      <InputField
        id={id}
        className={cx(classes.input__field, {
          [classes.input__field_withValue]: inputHasValue,
          [classes.input__field_disabled]: disabled,
        })}
        placeholder={placeholder ?? ''}
        type={type}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
    </InputWrapper>
  );
}
