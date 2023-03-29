import React, { useState } from 'react';

import classes from './QuestPage.module.scss';
import { Header } from '../OnBoarding/Header/Header';
import { QuestCard } from './QuestCard/QuestCard';
import { preparationCards } from '../mockData/QuestCards/PreparationCards';
import { movingCards } from '../mockData/QuestCards/MovingСards';
import { afterMovingCards } from '../mockData/QuestCards/AfterMovingCard';

export function QuestPage() {
  const [progress, setProgress] = useState(0);
  return (
    <div className={classes.questpage}>
      <Header text="Квест: Переезд" />
      <div className={classes.questpage__content}>
        <div className={classes.questpage__title}>Подгатовка</div>
        {preparationCards.map((card) => (
          <QuestCard description={card.description} id={card.id} progress={progress} done />
        ))}
        <div className={classes.questpage__title}>Переезд</div>
        {movingCards.map((card) => (
          <QuestCard description={card.description} id={card.id} progress={progress} done={false} />
        ))}
        <div className={classes.questpage__title}>После переезда</div>
        {afterMovingCards.map((card) => (
          <QuestCard description={card.description} id={card.id} progress={progress} done={false} />
        ))}
      </div>
    </div>
  );
}
