import React from 'react';

import classes from './QuestPage.module.scss';
import { Header } from '../OnBoarding/Header/Header';
import { QuestGroup } from './QuestGroup/QuestGroup';

import { useQuest } from './useQuest';

export function QuestPage() {
  const { questData } = useQuest();
  return (
    <div className={classes.questpage}>
      <Header text="Квест: Переезд" />
      <div className={classes.questpage__content}>
        {questData.map(({ id, title, quests }) => (
          <QuestGroup key={id} title={title} cards={quests} />
        ))}
      </div>
    </div>
  );
}
