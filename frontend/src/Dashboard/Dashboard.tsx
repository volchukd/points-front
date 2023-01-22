import React from 'react';
import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Actual } from './Actual';
import { Services } from './Services';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';
import { actualData, storiesData } from '../mockData';

import services1 from './img/services1.png';
import services2 from './img/services2.png';
import services3 from './img/services3.png';

import classes from './Dashboard.module.scss';

const dataServices = [
  {
    img: services1,
    id: '1',
    description: 'Перевод документов',
    // event: () => console.log('Переход на услуги'),
  },
  {
    img: services2,
    id: '2',
    description: 'Получение ВНЖ',
    // event: () => console.log('Переход на услуги'),
  },
  {
    img: services3,
    id: '3',
    description: 'Оформление страховки',
    // event: () => console.log('Переход на услуги'),
  },
];

const stories = storiesData.map((item) => (
  <Stories
    img={item.img}
    key={item.id}
    isActive={item.isActive}
  />
));

const questData = {
  title: 'Переезд',
  description: 'Проведем за руку по всем задачам для переезда и первого времени в новом месте',
  action: () => console.log('Квест "Переезд" запущен'),
};

export function Dashboard() {
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        <Header />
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
        <Actual data={actualData} />
      </div>
      <div className={classes.dashboard__services}>
        <Services data={dataServices} />
      </div>
    </div>
  );
}
