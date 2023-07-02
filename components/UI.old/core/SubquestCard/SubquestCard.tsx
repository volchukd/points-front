import cn from 'classnames';
import React from 'react';

import Lamp from './lamp.svg';
import Lock from './lock.svg';

import classes from './SubquestCard.module.scss';

interface Props {
  description: string;
  progress: number;
  count: number;
  isBlock?: boolean;
  action?: () => void;
}

export function SubquestCard({
  description,
  progress,
  count,
  isBlock,
  action,
}: Props) {
  type RenderContent = () => JSX.Element | null;

  const renderContent: RenderContent = () => {
    if (progress > 0) {
      return (
        <div
          className={cn(
            classes.subquestCard__state,
            classes.subquestCard__state_progress,
          )}
        >
          <div className={classes.subquestCard__started}>
            {`${progress}/${count}`}
          </div>
        </div>
      );
    }
    return (
      <div className={classes.subquestCard__state}>
        {isBlock ? <Lock /> : <Lamp />}
      </div>
    );
  };

  return (
    <button
      type="button"
      className={classes.subquestCard}
      onClick={action}
      disabled={isBlock}
    >
      {renderContent()}
      <div
        className={cn(
          classes.subquestCard__description,
          isBlock ? classes.subquestCard__description_block : '',
        )}
      >
        {description}
      </div>
    </button>
  );
}
