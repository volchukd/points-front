import React from 'react';

import classes from './Dashboard.module.scss';

export function Dashboard() {
  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        header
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
