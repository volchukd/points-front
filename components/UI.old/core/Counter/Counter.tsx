import classNames from 'classnames';
import React from 'react';

import IconMinus from './assets/minus.svg';
import IconPlus from './assets/plus.svg';

import classes from './Counter.module.scss';

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export function Counter({ value, onChange }: Props) {
  return (
    <div className={classes.counter}>
      <button
        type="button"
        className={classNames(classes.counter__button, classes.counter__plus)}
        onClick={() => value > 0 && onChange(+value - 1)}
        disabled={value === 0}
      >
        <IconMinus />
      </button>
      <input
        type="text"
        disabled
        value={value}
        className={classNames(
          classes.counter__input,
          value > 0 ? classes.counter__input_active : null,
        )}
      />
      <button
        type="button"
        className={classNames(classes.counter__button, classes.counter__minus)}
        onClick={() => onChange(+value + 1)}
      >
        <IconPlus />
      </button>
    </div>
  );
}
