'use client';

// Нужно придумать как сделать нормальный степпер совместимый с next

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Header } from '../../composite/Header';
import { ProgressBar } from '../../core/ProgressBar';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '../../core/ActionButton';

import { useStepperState } from './hooks/useStepperState';

import classes from './OnBoarding.module.scss';

import steps from './steps';

const defaultData = [
  {
    name: 'who are you moving in with',
    value: undefined,
    subValues: [],
  },
  {
    name: 'do you have a job',
    value: undefined,
    subValues: [],
  },
];

export function OnBoarding() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const { getValue, setValue, isFilled } = useStepperState(defaultData);

  const next = () => {
    if (activeStep === steps.length - 1) {
      router.push('/country');
      return;
    }
    setActiveStep((step) => step + 1);
  };

  const back = () => {
    if (activeStep === 0) {
      return;
    }
    setActiveStep((step) => step - 1);
  };

  const Component = steps[activeStep];

  return (
    <div className={classes.onboarding}>
      <Header text="Настройки квеста" onBack={back} />
      <div className={classes.onboarding__content}>
        <span className={classes.onboarding__description}>
          Пройдите опрос, чтоб мы знали, с чем вам нужно помочь
        </span>
        <div className={classes.onboarding__progressbar}>
          <ProgressBar
            progress={activeStep * 50}
            transitionTime={0.3}
          />
        </div>
        <div className={classes.onboarding__fields}>
          <Component getValue={getValue} setValue={setValue} />
        </div>
        <ActionButton
          text="Дальше"
          size={ActionButtonSizes.sm}
          variant={ActionButtonVariants.primary}
          className={classes.onboarding__next}
          onClick={next}
          disabled={!isFilled(activeStep)}
        />
      </div>
    </div>
  );
}
