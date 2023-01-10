import React from 'react';

import classes from './OnBoarding.module.scss';

export function OnBoarding() {
  return (
    <div className={classes.onboarding}>
      <div className={classes.onboarding__description}>
        Пройдите опрос, чтоб мы знали, с чем вам нужно помочь
      </div>
      <div className={classes.onboarding__content} />
    </div>
  );
}
