import React from 'react';
// import { useNavigate, useParams } from 'react-router-dom';

import { Header } from '../../OnBoarding/Header/Header';
import { QuestCard } from '../QuestCard/QuestCard';
import { SubquestCard } from '../SubquestCard/SubquestCard';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';

import { useQuest } from '../useQuest';

import { QuestGroup } from '../types';

import classes from './QuestPage.module.scss';

function findGroupAndQuestIndex(questGroups: QuestGroup[], questId: string | undefined): [
  QuestGroup,
  number
] | [] {
  for (const group of questGroups) {
    for (let i = 0; i < group.quests.length; i += 1) {
      if (group.quests[i].id === questId) {
        const resGroup = JSON.parse(JSON.stringify(group)) as QuestGroup;
        resGroup.quests[i]?.subquests?.sort((prev, next) => {
          if (prev.done === next.done) {
            return 0;
          }
          return prev.done ? -1 : 1;
        });
        return [resGroup, i];
      }
    }
  }
  return [];
}

export function QuestPage() {
  // const navigate = useNavigate();
  // const { questId } = useParams();

  const { questData: questGroups } = useQuest();

  const [group, i] = findGroupAndQuestIndex(questGroups, "questId");

  const questData = group && i !== undefined ? group.quests[i] : null;
  const progress = questData?.subquests?.reduce((count, el) => (el?.done ? count + 1 : count), 0);
  const nextQuestData = group && i !== undefined ? group.quests[i + 1] : null;
  const nextQuestProgress = nextQuestData?.subquests?.reduce((count, el) => (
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
              count={questData?.subquests?.length ?? 0}
              block={false}
            />
            <div className={classes.quest__subquests}>
              {!questData.subquests ? null : questData.subquests.map((item) => (
                <SubquestCard
                  key={item.id}
                  description={item.description}
                  done={item.done ?? false}
                // action={() => navigate(`/subquest/${item.id}`)}
                />
              ))}
            </div>
            {!nextQuestData ? null : (
              <QuestCard
                id={nextQuestData.id}
                description={nextQuestData.description}
                progress={nextQuestProgress ?? 0}
                count={nextQuestData?.subquests?.length ?? 0}
                // action={() => navigate(`/quests/${nextQuestData.id}`)}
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
