import React from 'react';
import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';

import classes from './Dashboard.module.scss';

const stories = [
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
  <Stories />,
];

const headerContent = [
  {
    text: 'Ваша страна: ',
    color: '#050556',
    id: '1',
  },
  {
    text: 'Россия',
    color: '#4763F1',
    id: '2',
  },
];

const questData = {
  title: 'Переезд',
  description: 'Проведем за руку по всем задачам для переезда и первого времени в новом месте',
  action: () => console.log('Квест "Переезд" запущен'),
};

export function Dashboard() {
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        <Header content={headerContent} />
      </div>
      <div className={classes.dashboard__stories}>
        <Slider elements={stories} />
      </div>
      <div className={classes.dashboard__quest}>
        <Quest
          title={questData.title}
          description={questData.description}
          action={questData.action}
        />
      </div>
      <div className={classes.dashboard__actual}>
        actual
      </div>
      <div className={classes.dashboard__services}>
        services
      </div>
    </div>
  );
}
