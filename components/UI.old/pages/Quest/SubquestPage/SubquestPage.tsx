'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

import { ISubquestGroup, ISubquest } from '@/common/types';
import { Header } from '@/components/UI.old/composite/Header';
import { ErrorMessage } from '@/components/UI.old/core/ErrorMessage/ErrorMessage';

import { useQuest } from '../../../../../common/hooks/useQuest';
import { SubquestCard } from '../../../core/SubquestCard/SubquestCard';
import { TaskCard } from '../../../core/TaskCard/TaskCard';

import classes from './SubquestPage.module.scss';

interface Props {
  id: string;
}

export function SubquestPage({ id }: Props) {
  const router = useRouter();
  const { questData } = useQuest();

  const { subquest, nextSubquest } = findSubquestsCouple(questData, id);

  return (
    <div className={classes.subquest}>
      <Header text={subquest ? 'Переезд' : 'Что-то пошло не так'} />
      <div className={classes.subquest__content}>
        {subquest ? (
          <>
            <SubquestCard
              description={subquest.description}
              progress={subquest.progress ?? 0}
              count={subquest?.tasks?.length ?? 0}
            />
            <div className={classes.subquest__tasks}>
              {!subquest.tasks
                ? null
                : subquest.tasks.map((item) => (
                    <TaskCard
                      key={item.id}
                      description={item.description}
                      done={item.done ?? false}
                      action={() => router.push(`/quest/task/${item.id}`)}
                    />
                  ))}
            </div>
            {!nextSubquest ? null : (
              <SubquestCard
                description={nextSubquest.description}
                progress={nextSubquest.progress ?? 0}
                count={nextSubquest?.tasks?.length ?? 0}
                action={() => router.push(`/subquest/${nextSubquest.id}`)}
              />
            )}
          </>
        ) : (
          <ErrorMessage>Сабквест не найден 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}

function findSubquestsCouple(
  questData: ISubquestGroup[],
  subquestId: string | undefined,
): {
  subquest?: ISubquest;
  nextSubquest?: ISubquest;
} {
  if (!subquestId) {
    return {};
  }

  for (const group of questData) {
    const i = group.subquests.findIndex(
      (subquest) => subquest.id === subquestId,
    );

    if (i !== -1) {
      return {
        subquest: group.subquests[i],
        nextSubquest: group.subquests[i + 1], // возможно стоит брать следующий невыполненный
      };
    }
  }

  return {};
}
