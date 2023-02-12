import React from 'react';

import { Header } from './Header/Header';

import classes from './Dashboard.module.scss';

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

export function Dashboard() {
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        <Header content={headerContent} />
      </div>
      <div className={classes.dashboard__stories}>
        stories
      </div>
      <div className={classes.dashboard__quest}>
        quest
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
