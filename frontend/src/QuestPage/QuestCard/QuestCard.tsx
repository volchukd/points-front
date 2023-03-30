import React from 'react';

import classes from './QuestCard.module.scss';

import lamp from '../imgs/lamp.svg';
import lock from './lock.svg';

interface Props {
  description: string,
  id: string,
  progress: number,
  count: number,
  block: boolean,
}

export function QuestCard({
  description, id, progress, count, block,
}: Props) {
  type RenderContent = () => JSX.Element | null;

  const renderContent: RenderContent = () => {
    if (block) {
      return (
        <div>
          <img src={lock} alt="lock" className={classes.questcard__svg} />
        </div>
      );
    }
    if (progress === 0) {
      return (
        <div>
          <img src={lamp} alt="lamp" className={classes.questcard__svg} />
        </div>
      );
    }
    return (
      <div className={classes.questcard__done}>
        {progress}
        /
        {count}
      </div>
    );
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

// синяя часть не квадратная, текст не центруется,
// нужно ограничение по длине строки, типо максимум две строки, потом ...

// при нажатии должен вести на страницу квеста, по id (хотя нет, пусть лучше принимает action,
// потому что есть страница, на которой такая же карточка, но неё, уже нельзя тыкать)
// + если action есть cursor: pointer иначе обычный
