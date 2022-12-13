import React from 'react';
import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Actual } from './Actual';
import { Services } from './Services';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';

import slider1 from './img/slider1.png';
import slider2 from './img/slider2.png';
import slider3 from './img/slider3.png';
import slider4 from './img/slider4.png';

import actual1 from './img/actual1.png';
import actual2 from './img/actual2.png';
import actual3 from './img/actual3.png';

import services1 from './img/services1.png';
import services2 from './img/services2.png';
import services3 from './img/services3.png';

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

const dataActual = [
  {
    img: actual1,
    description: 'Подготовка к переезду',
    event: () => console.log('Переход на актуальное'),
  },
  {
    img: actual2,
    description: 'Куда ехать без визы?',
    event: () => console.log('Переход на актуальное'),
  },
  {
    img: actual3,
    description: 'Куда ехать без визы?',
    event: () => console.log('Переход на актуальное'),
  },
];

const dataServices = [
  {
    img: services1,
    description: 'Перевод документов',
    event: () => console.log('Переход на услуги'),
  },
  {
    img: services2,
    description: 'Получение ВНЖ',
    event: () => console.log('Переход на услуги'),
  },
  {
    img: services3,
    description: 'Оформление страховки',
    event: () => console.log('Переход на услуги'),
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
        <Actual data={dataActual} />
      </div>
      <div className={classes.dashboard__services}>
        <Services data={dataServices} />
      </div>
    </div>
  );
}
