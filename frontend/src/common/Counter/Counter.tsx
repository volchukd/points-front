import React, { useState } from 'react';
import classNames from 'classnames';

import classes from './Counter.module.scss';
import { ReactComponent as Plus } from './plus.svg';
import { ReactComponent as Minus } from './minus.svg';

export function Counter() {
  const [counterValue, setCounterValue] = useState(0);
  return (
    <div className={classes.counter}>
      <button
        type="button"
        className={classNames(classes.counter__button, classes.counter__plus)}
        onClick={() => counterValue > 0 && setCounterValue(counterValue - 1)}
        disabled={counterValue === 0}
      >
        <Minus />
      </button>
      <input
        type="text"
        disabled
        value={counterValue}
        className={
          classNames(
            classes.counter__input,
            counterValue > 0 ? classes.counter__input_active : null,
          )
        }
      />
      <button
        type="button"
        className={classNames(classes.counter__button, classes.counter__minus)}
        onClick={() => setCounterValue(counterValue + 1)}
      >
        <Plus />
      </button>
    </div>
  );
}
