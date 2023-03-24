import React, { useState } from 'react';

import classes from './QuestCard.module.scss';
import { ReactComponent as Lamp } from '../imgs/lamp.svg';

interface CardProps {
  description: string,
  id: string,
}

export function QuestCard({ description, id }: CardProps) {
  const [progress, setProgress] = useState(5);

  type RenderContent = () => JSX.Element | null;

  const renderContent: RenderContent = () => {
    if (progress === 0) {
      return (
        <div>
          <Lamp className={classes.questcard__lamp} />
        </div>
      );
    } if (progress >= 5) {
      return (
        <div className={classes.questcard__done}>
          5/5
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

// синяя часть не квадратная, текст не центруется,
// нужно ограничение по длине строки, типо максимум две строки, потом ...

// при нажатии должен вести на страницу квеста, по id (хотя нет, пусть лучше принимает action,
// потому что есть страница, на которой такая же карточка, но неё, уже нельзя тыкать)
// + если action есть cursor: pointer иначе обычный

// прогресс надо пробрасывать через пропсы,
// наверное я буду считать его в QuestGroup (и не только там)

// и сейчас если предать в прогресс 1 или 2 и тд, то число пропадает
