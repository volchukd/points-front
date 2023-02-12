import React from 'react';
import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';

import slider1 from './img/slider1.png';
import slider2 from './img/slider2.png';
import slider3 from './img/slider3.png';
import slider4 from './img/slider4.png';

import classes from './Dashboard.module.scss';

const dataStories = [
  {
    description: 'Lorem ipsum dolor aaaaaaaaaaaa',
    img: slider1,
    id: '1',
    active: true,
  },
  {
    description: 'Lorem ipsum dolor aaaaaaaaaaaa',
    img: slider2,
    id: '2',
    active: false,
  },
  {
    description: 'Lorem ipsum dolor aaaaaaaaaaaa',
    img: slider3,
    id: '3',
    active: false,
  },
  {
    description: 'Lorem ipsum dolor aaaaaaaaaaaa',
    img: slider4,
    id: '4',
    active: true,
  },
  {
    description: 'Lorem ipsum dolor aaaaaaaaaaaa',
    img: slider4,
    id: '5',
    active: true,
  },
];

const stories = dataStories.map((item) => (
  <Stories
    img={item.img}
    key={item.id}
    active={item.active}
    description={item.description}
  />
));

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
