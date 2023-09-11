'use client';

import { Header } from '@/components/UI.old/composite/Header';

import { useQuest } from '../../../../../common/hooks/useQuest';
import { SubquestGroup } from '../SubquestGroup/SubquestGroup';

import classes from './QuestPage.module.scss';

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
