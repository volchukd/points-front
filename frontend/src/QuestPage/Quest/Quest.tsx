import React from 'react';
import { useParams } from 'react-router-dom';

import { Header } from '../../OnBoarding/Header/Header';
import { QuestCard } from '../QuestCard/QuestCard';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';

import { questGroups } from '../../mockData/Quests';

import classes from './Quest.module.scss';

function findQuest(questId: string | undefined): {
  id: string,
  description: string,
  subquest?: {
    id: string;
    description: string;
    done: boolean;
  }[]
} | null {
  for (const group of questGroups) {
    for (const quest of group.cards) {
      if (quest.id === questId) {
        return quest;
      }
    }
  }
  return null;
}

export function Quest() {
  const { questId } = useParams();
  const questData = findQuest(questId);
  return (
    <div className={classes.quest}>
      <Header text="Квест: Переезд" />
      <div className={classes.quest__content}>
        {questData ? (
          <>
            <QuestCard id={questData.id} description={questData.description} />
            <div className={classes.quest__subquests}>
              asdasd
            </div>
          </>
        ) : (
          <ErrorMessage>Квест не найден 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}
