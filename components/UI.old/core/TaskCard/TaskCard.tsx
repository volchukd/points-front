import React from 'react';
import cn from 'classnames';

import classes from './TaskCard.module.scss';

import Lamp from './lamp.svg';
import Checkbox from './checkbox.svg';

interface Props {
  description: string;
  done: boolean;
  action?: () => void;
}

export function TaskCard({ description, done, action }: Props) {
  return (
    <button
      type="button"
      className={cn(classes.taskCard, {
        [classes.taskCard_active]: done,
      })}
      onClick={action}
    >
      <div className={classes.taskCard__iconWrapper}>
        <div className={classes.taskCard__icon}>
          {done ? <Checkbox /> : <Lamp />}
        </div>
      </div>
      <div className={classes.taskCard__descriptionWrapper}>
        <div className={classes.taskCard__description}>
          {description}
        </div>
      </div>
    </button>
  );
}
