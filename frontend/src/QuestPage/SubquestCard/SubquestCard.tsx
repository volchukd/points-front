import React from 'react';
import cn from 'classnames';

import classes from './SubquestCard.module.scss';

import lamp from '../imgs/lamp.svg';
import checkbox from '../imgs/checkbox.svg';

interface Props {
  id: string;
  description: string;
  done: boolean;
}

export function SubquestCard({ id, description, done }: Props) {
  return (
    <div className={classes.subquestCard}>
      <div className={cn(classes.subquestCard__iconWrapper, {
        [classes.subquestCard__iconWrapper_active]: done,
      })}
      >
        <div className={classes.subquestCard__icon}>
          <img src={done ? checkbox : lamp} alt="subquest card icon" />
        </div>
      </div>
      <div className={cn(classes.subquestCard__descriptionWrapper, {
        [classes.subquestCard__descriptionWrapper_active]: done,
      })}
      >
        <div className={cn(classes.subquestCard__description, {
          [classes.subquestCard__description_active]: done,
        })}
        >
          {description}
        </div>
      </div>
    </div>
  );
}
