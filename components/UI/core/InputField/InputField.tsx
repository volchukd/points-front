import React, { useState } from 'react';

import classes from './InputField.module.scss';
import cn from 'classnames';
import { TInputOnChangeEvent } from '@/common/types';

interface Props {
  id?: string;
  type?: 'text' | 'email' | 'password';
  className?: string;
  placeholder?: string;
  onChange?: (e: TInputOnChangeEvent) => void;
}

export function InputField(
  {
    id,
    type = 'text',
    className,
    placeholder,
    onChange,
  } : Props,
) {
  const [value, setValue] = useState('');

  return (
    <input
      className={cn(classes.inputField, className)}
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
