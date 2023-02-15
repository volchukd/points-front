import React from 'react';

import classes from './ValidationInput.module.scss';

import { Input } from '../Input';

interface InputProps {
  name: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  multiline: boolean;
}

export function ValidationInput({
  name, value, placeholder, onChange, multiline,
}: InputProps) {
  return (
    <div className={classes.search}>
      <Input
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        multiline={multiline}
      />
      {value ? null : <span className={classes.search__text}>Обязательно для заполнения!</span>}
    </div>
  );
}
