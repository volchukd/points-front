import React from 'react';
import cn from 'classnames';

import classes from './SubquestCard.module.scss';

import lamp from '../imgs/lamp.svg';
import checkbox from '../imgs/checkbox.svg';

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
          <img src={done ? checkbox : lamp} alt="subquest card icon" />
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
