import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Header } from '../../OnBoarding/Header/Header';
import { QuestCard } from '../QuestCard/QuestCard';
import { SubquestCard } from '../SubquestCard/SubquestCard';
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
  const navigate = useNavigate();
  const { questId } = useParams();
  const questData = findQuest(questId);
  const progress = questData?.subquest?.reduce((count, el) => (el?.done ? count + 1 : count), 0);
  return (
    <div className={classes.quest}>
      <Header text="Квест: Переезд" />
      <div className={classes.quest__content}>
        {questData ? (
          <>
            <QuestCard
              id={questData.id}
              description={questData.description}
              progress={progress ?? 0}
              count={questData?.subquest?.length ?? 0}
              block={false}
            />
            <div className={classes.quest__subquests}>
              {!questData.subquest ? null : questData.subquest.map((item) => (
                <SubquestCard
                  key={item.id}
                  description={item.description}
                  done={item.done}
                  action={() => navigate(`/subquest/${item.id}`)}
                />
              ))}
            </div>
          </>
        ) : (
          <ErrorMessage>Квест не найден 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}
