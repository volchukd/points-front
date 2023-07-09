import React, { MouseEventHandler, useState } from 'react';

import { Icon32Px } from '../Icon32Px';

import classes from './PlusMinus.module.scss';

export function PlusMinus() {
  const [count, setCount] = useState(0);

  const increment: MouseEventHandler<HTMLButtonElement> = () => {
    setCount((prevCount: number) => prevCount + 1);
  };

  const decrement: MouseEventHandler<HTMLButtonElement> = () => {
    setCount(count - 1);
  };

  return (
    <div className={classes.counter}>
      <button className={classes.counter__buttun} onClick={increment}>
        <Icon32Px name="plus" color="blue" />
      </button>
      <input
        type="number"
        className={classes.counter__input}
        placeholder={`${count}`}
        disabled
      />
      <button
        className={classes.counter__buttun}
        onClick={decrement}
        disabled={count <= 0}
      >
        <Icon32Px name="minus" color="blue" />
      </button>
    </div>
  );
}
