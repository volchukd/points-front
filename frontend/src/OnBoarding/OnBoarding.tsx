import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import classes from './OnBoarding.module.scss';
import { ReactComponent as Arrow } from './arrow.svg';

interface LocationState {
  activeStep: number;
}

const data = [
  {
    question: 'Кто ты 1',
  },
  {
    question: 'Кто ты 2',
  },
  {
    question: 'Кто ты 3',
  },
  {
    question: 'Кто ты 4',
  },
];

export function OnBoarding() {
  const location = useLocation();
  const state = location.state as LocationState;
  const activeStep = state?.activeStep || 0;
  const dataNum = data[activeStep];
  const navigate = useNavigate();
  const goBack = () => navigate(-1);
  const go = () => navigate(
    location.pathname,
    { state: { activeStep: activeStep + 1 } },
  );

  return (
    <div className={classes.onboarding}>
      <div className={classes.onboarding__haeder}>
        <button onClick={goBack} type="button" className={classes.onboarding__prev}>
          <Arrow />
        </button>
        <span className={classes.onboarding__text}>Настройки квеста</span>
      </div>
      <div className={classes.onboarding__content}>
        <span className={classes.onboarding__description}>
          Пройдите опрос, чтоб мы знали, с чем вам нужно помочь
        </span>
        <div>{dataNum.question}</div>
        <div className={classes.onboarding__progressbar} />
        <button onClick={go} type="button" className={classes.onboarding__next}>
          Дальше
        </button>
      </div>
    </div>
  );
}
