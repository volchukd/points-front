import React from 'react';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '../../common/ActionButton';
import classes from './Quest.module.scss';

interface QuestProps {
  title: string;
  description: string;
  action: () => void;
}

export function Quest({ title, description, action }: QuestProps) {
  return (
    <div className={classes.quest}>
      <h2 className={classes.quest__header}>
        <span className={classes.quest__headerItem_dark}>Квест: </span>
        <span className={classes.quest__headerItem_blue}>{title}</span>
      </h2>
      <span className={classes.quest__description}>
        {description}
      </span>
      <ActionButton
        text="Начать"
        size={ActionButtonSizes.lg}
        variant={ActionButtonVariants.primary}
        className={classes.country__btn}
        onClick={() => action()}
      />
    </div>
  );
}
