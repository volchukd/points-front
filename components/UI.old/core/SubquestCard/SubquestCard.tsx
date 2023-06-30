import React from 'react';

import classNames from 'classnames';
import classes from './SubquestCard.module.scss';

import Lamp from './lamp.svg';
import Lock from './lock.svg';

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
          className={classNames(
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
        className={classNames(
          classes.subquestCard__description,
          isBlock ? classes.subquestCard__description_block : '',
        )}
      >
        {description}
      </div>
    </button>
  );
}
