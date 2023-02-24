import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from './Header/Header';
import { ProgressBar } from '../common/ProgressBar';
import { ActionButton, ActionButtonVariants, ActionButtonSizes } from '../common/ActionButton';
import classes from './OnBoarding.module.scss';
import steps from './steps';

interface LocationState {
  activeStep: number;
}

interface Data {
  name: string;
  value: string | number | boolean | null | undefined;
  subValues: {
    name: string;
    value: string | number | boolean | null | undefined;
  }[];
}

const defaultData: Data[] = [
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
  const location = useLocation();
  const state = location.state as LocationState;
  const activeStep = state?.activeStep || 0;
  const navigate = useNavigate();
  const go = () => navigate(
    location.pathname,
    { state: { activeStep: activeStep + 1 } },
  );
  const onClick = () => {
    if (activeStep === 0) {
      return go();
    }
    return navigate('/select-country');
  };

  const [data, setData] = useState<Data[]>(defaultData);

  const getValue = (
    index: number,
    subValueName?: string,
  ): string | number | boolean | null | undefined => {
    if (subValueName) {
      return data[index].subValues.find((item) => item.name === subValueName)?.value;
    }
    return data[index].value;
  };

  const setValue = (
    newValue: string | number | boolean | undefined,
    index: number,
    subValueName?: string,
  ) => {
    setData((prevData) => {
      const newData = [...prevData];
      if (!subValueName) {
        newData[index].value = newValue;
        return newData;
      }
      const subIndex = newData[index].subValues.findIndex((item) => item.name === subValueName);
      if (subIndex !== -1) {
        newData[index].subValues[subIndex].value = newValue;
      } else {
        newData[index].subValues.push({
          name: subValueName,
          value: newValue,
        });
      }
      return newData;
    });
  };

  const checkFilled = (index: number): boolean => {
    if (data[index].value === undefined || data[index].value === null) {
      return false;
    }
    if (index === 0) {
      switch (data[index].value) {
        case 'alone':
          return true;
        case 'notAlone':
          return getValue(0, 'spouse') !== null && getValue(0, 'spouse') !== undefined;
        case 'withCompany':
          return true;
        case 'anotherCase':
          return Boolean(getValue(0, 'caseDescription'));
        default:
          return false;
      }
    }
    if (index === 1) {
      return true;
    }
    return false;
  };

  const Component = steps[activeStep];

  return (
    <div className={classes.onboarding}>
      <Header text="Настройки квеста" />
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
          onClick={onClick}
          disabled={!checkFilled(activeStep)}
        />
      </div>
    </div>
  );
}
