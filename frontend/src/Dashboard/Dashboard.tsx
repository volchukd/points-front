import React from 'react';

import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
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
  <Stories />];

export function Dashboard() {
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        header
      </div>
      <div className={classes.dashboard__stories}>
        <Slider elements={stories} />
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
