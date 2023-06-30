import React from 'react';
import classNames from 'classnames';
import classes from './Radio.module.scss';

interface Props<T extends string | boolean> {
  id: string;
  name: string;
  value: T;
  checked: boolean;
  onChange: (value: T) => void;
  text: string | React.ReactNode;
  className?: string | null | undefined;
  children?: React.ReactNode | React.ReactNode[] | null | undefined;
}

export function Radio<T extends string | boolean>({
  id,
  name,
  value,
  checked,
  className,
  onChange,
  text,
  children,
}: Props<T>) {
  return (
    <>
      <input
        type="radio"
        className={classes.radio}
        id={id}
        name={name}
        value={value.toString()}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <label
        className={classNames(classes.radio__label, className)}
        htmlFor={id}
      >
        {text}
      </label>
      {checked && children ? children : null}
    </>
  );
}
