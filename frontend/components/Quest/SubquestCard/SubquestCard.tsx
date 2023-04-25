import React from 'react';
import cn from 'classnames';

import classes from './SubquestCard.module.scss';

import IconLamp from '../imgs/lamp.svg';
import IconCheckbox from '../imgs/checkbox.svg';

interface Props {
  description: string;
  done: boolean;
  action?: () => void;
}

export function SubquestCard({ description, done, action }: Props) {
  return (
    <button
      type="button"
      className={cn(classes.subquestCard, {
        [classes.subquestCard_active]: done,
      })}
      onClick={action}
    >
      <div className={classes.subquestCard__iconWrapper}>
        <div className={classes.subquestCard__icon}>
          {done ? <IconCheckbox /> : <IconLamp />}
        </div>
      </div>
      <div className={classes.subquestCard__descriptionWrapper}>
        <div className={classes.subquestCard__description}>
          {description}
        </div>
      </div>
    </button>
  );
}
