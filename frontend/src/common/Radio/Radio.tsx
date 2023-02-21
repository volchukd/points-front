import React from 'react';
import cs from 'classnames';
import classes from './Radio.module.scss';

interface Props {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  text: string | React.ReactNode;
  className?: string | null | undefined;
  children?: React.ReactNode | React.ReactNode[] | null | undefined;
}

export function Radio({
  id, name, value, checked, className, onChange, text, children,
}: Props) {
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
      <label className={cs(classes.radio__label, className)} htmlFor={id}>
        {text}
      </label>
      {!checked || !children || (Array.isArray(children) && !children.length) ? null : (
        <div className={classes.radio__subquestions}>
          {children}
        </div>
      )}
    </>
  );
}
