import React from 'react';
import cs from 'classnames';
import classes from './Radio.module.scss';

interface RadioProps {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  text: string | React.ReactNode;
  className?: string | null | undefined;
  elements?: React.ReactNode[] | null | undefined;
}

export function Radio({
  id, name, value, checked, className, onChange, text, elements,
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
      <label className={cs(classes.radio__label, className)} htmlFor={id}>
        {text}
      </label>
      {!checked || !elements?.length ? null : (
        <div className={classes.radio__subquestions}>
          {elements}
        </div>
      )}
    </>
  );
}

Radio.defaultProps = {
  className: undefined,
  elements: undefined,
};
