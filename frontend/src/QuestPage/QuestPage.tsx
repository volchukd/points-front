import React, { useState } from 'react';

import classes from './QuestPage.module.scss';
import { Header } from '../OnBoarding/Header/Header';
import { QuestGroup } from './QuestGroup/QuestGroup';

import { questGroups } from '../mockData/Quests';

export function QuestPage() {
  const [progress, setProgress] = useState(0);
  return (
    <div className={classes.questpage}>
      <Header text="Квест: Переезд" />
      <div className={classes.questpage__content}>
        {questGroups.map(({ id, title, cards }) => (
          <QuestGroup key={id} title={title} cards={cards} />
        ))}
      </div>
    </div>
  );
}
