import React from 'react';

import classes from './OnBoarding.module.scss';
import { ReactComponent as Arrow } from './arrow.svg';

export function OnBoarding() {
  return (
    <div className={classes.onboarding}>
      <div className={classes.onboarding__haeder}>
        <button type="button" className={classes.onboarding__prev}>
          <Arrow />
        </button>
        <span className={classes.onboarding__text}>Настройки квеста</span>
      </div>
      <div className={classes.onboarding__content}>
        <span className={classes.onboarding__description}>
          Пройдите опрос, чтоб мы знали, с чем вам нужно помочь
        </span>
        <div className={classes.onboarding__progressbar} />
        <button type="button" className={classes.onboarding__next}>
          Дальше
        </button>
      </div>
    </div>
  );
}
