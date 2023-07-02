import cn from 'classnames';
import React, { useState } from 'react';

import { EIcon32PxNames, Icon32Px } from '../../atoms/Icon32Px';
import { InputField } from '../../atoms/InputField';
import { InputLabel } from '../../atoms/InputLabel';
import { Notification } from '../../atoms/Notification';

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
    <Icon32Px iconName={EIcon32PxNames.EyeOff} />
  ) : (
    <Icon32Px iconName={EIcon32PxNames.EyeOn} />
  );
  const inputHasValue = value !== '';
  const inputType = isInputTypePassword ? 'password' : 'text';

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
          type={inputType}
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

        <button
          className={classes.input__changeType}
          type="button"
          onClick={() => setIsInputTypePassword(!isInputTypePassword)}
        >
          {changeTypeIcon}
        </button>
      </label>

      {hasError && <Notification text={errorMessage} />}
    </div>
  );
}
