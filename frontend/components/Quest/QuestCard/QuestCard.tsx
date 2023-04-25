import React from 'react';

import classes from './QuestCard.module.scss';

import IconLamp from '../imgs/lamp.svg';
import IconLock from '../imgs/lock.svg';

interface Props {
  description: string,
  id: string,
  progress: number,
  count: number,
  block: boolean,
  action?: () => void,
}

export function QuestCard({
  description, id, progress, count, block, action,
}: Props) {
  type RenderContent = () => JSX.Element | null;

  const renderContent: RenderContent = () => {
    if (block) {
      return (
        <div>
          {/* <img src={lock} alt="lock" className={classes.questcard__svg} /> */}
          <IconLock />
        </div>
      );
    }
    if (progress === 0) {
      return (
        <div className={classes.questcard__progress}>
          {/* <img src={lamp} alt="lamp" className={classes.questcard__svg} /> */}
          <IconLamp />
        </div>
      );
    }
    return (
      <div className={classes.questcard__done}>
        {`${progress} / ${count}`}
      </div>
    );
  };
  return (
    <button type="button" className={classes.questcard} onClick={action ? () => action() : undefined}>
      {renderContent()}
      <div className={classes.questcard__description}>
        {description}
      </div>
    </button>
  );
}
