import React from 'react';

import { truncate } from '../helpers';

import classes from './Quest.module.scss';

interface QuestProps {
  title: string;
  description: string;
  action: () => void;
}

export function Quest({ title, description, action }: QuestProps) {
  return (
    <div className={classes.quest}>
      <h2 className={classes.quest__header}>
        <span className={classes['quest__header-item--dark']}>Квест: </span>
        <span className={classes['quest__header-item--blue']}>{title}</span>
      </h2>
      <span className={classes.quest__description}>
        {truncate(description, 180)}
      </span>
      <button type="button" className={classes.quest__button} onClick={() => action()}>
        Начать
      </button>
    </div>
  );
}
