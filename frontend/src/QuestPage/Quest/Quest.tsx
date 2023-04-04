import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Header } from '../../OnBoarding/Header/Header';
import { QuestCard } from '../QuestCard/QuestCard';
import { SubquestCard } from '../SubquestCard/SubquestCard';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';

import { questGroups } from '../../mockData/Quests';

import classes from './Quest.module.scss';

function findGroupAndIndex(questId: string | undefined): [
  {
    id: string,
    title: string,
    cards: {
      description: string,
      id: string,
      subquest?: {
          id: string,
          description: string,
          done: boolean
      }[]
    }[]
  },
  number
] | [] {
  for (const group of questGroups) {
    for (let i = 0; i < group.cards.length; i += 1) {
      if (group.cards[i].id === questId) {
        group.cards[i]?.subquest?.sort((prev, next) => ( // сортировать потом нужно будет не тут
          next.done ? 1 : -1
        ));
        return [group, i];
      }
    }
  }
  return [];
}

export function Quest() {
  const navigate = useNavigate();
  const { questId } = useParams();
  const [group, i] = findGroupAndIndex(questId);
  const questData = group && i !== undefined ? group.cards[i] : null;
  const progress = questData?.subquest?.reduce((count, el) => (el?.done ? count + 1 : count), 0);
  const nextQuestData = group && i !== undefined ? group.cards[i + 1] : null;
  const nextQuestProgress = nextQuestData?.subquest?.reduce((count, el) => (
    el?.done ? count + 1 : count
  ), 0);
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
            {!nextQuestData ? null : (
              <QuestCard
                id={nextQuestData.id}
                description={nextQuestData.description}
                progress={nextQuestProgress ?? 0}
                count={nextQuestData?.subquest?.length ?? 0}
                action={() => navigate(`/quests/${nextQuestData.id}`)}
                block={false}
              />
            )}
          </>
        ) : (
          <ErrorMessage>Квест не найден 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}
