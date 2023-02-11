import React from 'react';

import classes from './Radio.module.scss';

interface RadioProps {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  text: string | React.ReactNode;
}

export function Radio({
  id, name, value, checked, onChange, text,
}: RadioProps) {
  return (
    <>
      <input
        type="radio"
        className={classes.radio}
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <label htmlFor={id}>
        {text}
      </label>
    </>
  );
}
