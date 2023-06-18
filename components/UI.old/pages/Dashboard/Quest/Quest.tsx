import React from 'react';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '../../../core/ActionButton';
import classes from './Quest.module.scss';

interface Props {
  title: string;
  content?: React.ReactNode | React.ReactNode[];
  description?: string;
  action?: () => void;
}

export function Quest({
  title,
  content,
  description,
  action,
}: Props) {
  return (
    <div className={classes.quest}>
      <h2 className={classes.quest__header}>
        <span className={classes.quest__headerItem_dark}>Квест: </span>
        <span className={classes.quest__headerItem_blue}>{title}</span>
      </h2>
      {!content ? (
        <>
          <span className={classes.quest__description}>
            {description}
          </span>
          {!action ? null : (
            <ActionButton
              text="Начать"
              size={ActionButtonSizes.lg}
              variant={ActionButtonVariants.primary}
              className={classes.country__btn}
              onClick={() => action()}
            />
          )}
        </>
      ) : content}
    </div>
  );
}
