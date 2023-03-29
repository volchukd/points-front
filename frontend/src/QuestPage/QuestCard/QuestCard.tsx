import React from 'react';

import classes from './QuestCard.module.scss';
import lamp from './lamp.svg';
import lock from './lock.svg';

interface CardProps {
  description: string,
  id: string,
  progress: number,
  done: boolean,
}

export function QuestCard({
  description, id, progress, done,
}: CardProps) {
  type RenderContent = () => JSX.Element | null;

  const renderContent: RenderContent = () => {
    if (progress === 0 && done) {
      return (
        <div>
          <img src={lamp} alt="lamp" className={classes.questcard__svg} />
        </div>
      );
    } if (progress >= 5 && done) {
      return (
        <div className={classes.questcard__done}>
          5/5
        </div>
      );
    } if (!done) {
      return (
        <div>
          <img src={lock} alt="lock" className={classes.questcard__svg} />
        </div>
      );
    }
    return null;
  };
  return (
    <div className={classes.questcard}>
      <div className={classes.questcard__progress}>
        {renderContent()}
      </div>
      <div className={classes.questcard__description}>
        {description}
      </div>
    </div>
  );
}
