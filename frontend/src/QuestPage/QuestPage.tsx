import React from 'react';

import classes from './QuestPage.module.scss';
import { Header } from '../OnBoarding/Header/Header';

export function QuestPage() {
  return (
    <div className={classes.questpage}>
      <Header text="Квест: Переезд" />
      <div className={classes.questpage__content}>
        <div className={classes.questpage__title}>Подгатовка</div>
        <div className={classes.questpage__title}>Переезд</div>
        <div className={classes.questpage__title}>После переезда</div>
      </div>
    </div>
  );
}
