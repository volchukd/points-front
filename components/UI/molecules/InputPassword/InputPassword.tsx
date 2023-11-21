import React, { useState } from 'react';

import cx from 'clsx';

import { Icon32Px } from '../../atoms/Icon32Px';
import { InputField } from '../../atoms/InputField';
import { InputWrapper } from '../InputWrapper/InputWrapper';

import classes from './InputPassword.module.scss';

interface IProps {
  id: string;
  label: string;
  errorMessage: string;
  hasError: boolean;
  disabled: boolean;
  placeholder?: string;
}

export function InputPassword({
  id,
  placeholder,
  label,
  errorMessage,
  hasError,
  disabled,
}: IProps) {
  const [value, setValue] = useState('');
  const [isInputTypePassword, setIsInputTypePassword] = useState(true);

  const changeTypeIcon = isInputTypePassword ? (
    <Icon32Px name="eyeOff" />
  ) : (
    <Icon32Px name="eyeOn" />
  );
  const inputHasValue = value !== '';
  const inputType = isInputTypePassword ? 'password' : 'text';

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
          [classes.input_disabled]: disabled,
        })}
        placeholder={placeholder ?? ''}
        type={inputType}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />

      <button
        className={classes.input__changeType}
        type="button"
        onClick={() => setIsInputTypePassword(!isInputTypePassword)}
      >
        {changeTypeIcon}
      </button>
    </InputWrapper>
  );
}
