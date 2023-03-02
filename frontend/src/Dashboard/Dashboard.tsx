import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Actual } from './Actual';
import { Services } from './Services';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';
import { mediaCardsCountries, storiesData, servicesData } from '../mockData';

import classes from './Dashboard.module.scss';

const stories = storiesData.map((item) => (
  <Stories
    img={item.img}
    key={item.id}
    isActive={item.isActive}
  />
));

export function Dashboard() {
  const navigate = useNavigate();
  const questData = {
    title: 'Переезд',
    description: 'Проведем за руку по всем задачам для переезда и первого времени в новом месте',
    action: () => navigate('/onboarding'),
  };
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        {/* <Header /> */}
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
        <Actual data={mediaCardsCountries} />
      </div>
      <div className={classes.dashboard__services}>
        <Services data={servicesData} />
      </div>
    </div>
  );
}
