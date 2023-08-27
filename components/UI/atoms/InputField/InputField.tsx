import React, { useState } from 'react';

import cx from 'clsx';

import { TInputOnChangeEvent } from '@/common/types';

import classes from './InputField.module.scss';

interface IProps {
  id?: string;
  type?: 'text' | 'email' | 'password';
  className?: string;
  placeholder?: string;
  onChange?: (e: TInputOnChangeEvent) => void;
}

export function InputField({
  id,
  type = 'text',
  className,
  placeholder,
  onChange,
}: IProps) {
  const [value, setValue] = useState('');

  return (
    <input
      className={cx(classes.inputField, className)}
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        setValue(e.target.value);
        if (onChange) {
          onChange(e);
        }
      }}
    />
  );
}
