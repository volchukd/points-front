'use client';

import { Header } from '@/components/UI.old/composite/Header';
import { SubquestGroup } from '../SubquestGroup/SubquestGroup';

import classes from './QuestPage.module.scss';

import { useQuest } from '../../../../../common/hooks/useQuest';

export function QuestPage() {
  // const { questData } = useQuest();
  return (
    <div className={classes.quest}>
      <Header text="Переезд" />
      <div className={classes.quest__content}>
        {/* {questData.map(({ id, title, subquests }, index) => (
          <SubquestGroup
            key={id}
            title={title}
            subquests={subquests}
            isBlock={index === 0 ? false : !questData[index - 1].done}
          />
        ))} */}
      </div>
    </div>
  );
}
