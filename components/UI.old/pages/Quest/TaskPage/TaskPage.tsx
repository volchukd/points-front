'use client';

import { useRouter } from 'next/navigation';

import { Header } from '@/components/UI.old/composite/Header';
import { ErrorMessage } from '@/components/UI.old/core/ErrorMessage/ErrorMessage';

import { tasks } from '@/common/mockData/Quests';

import {
  ActionButton,
  ActionButtonSizes,
  ActionButtonVariants,
} from '../../../core/ActionButton';

import classes from './TaskPage.module.scss';

import { useQuest } from '../../../../../common/hooks/useQuest';

interface Props {
  id: string;
}

export function TaskPage({ id }: Props) {
  const router = useRouter();
  const { saveCompletedTask } = useQuest();

  const currentTask = tasks.find((item) => item.id === id);

  return (
    <div className={classes.task__wrapper}>
      <Header text={currentTask?.description ?? 'Что-то пошло не так'} />
      <div className={classes.task}>
        {currentTask && id ? (
          <>
            <div
              className={classes.task__content}
              dangerouslySetInnerHTML={{ __html: currentTask?.content }}
            />
            <ActionButton
              text="Готов"
              variant={ActionButtonVariants.primary}
              size={ActionButtonSizes.block}
              onClick={() => {
                saveCompletedTask(id);
                router.back();
              }}
            />
          </>
        ) : (
          <ErrorMessage>Задача не найдена 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}
