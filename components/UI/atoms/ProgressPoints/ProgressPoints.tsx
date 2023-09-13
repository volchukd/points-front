import cx from 'clsx';

import { Text } from '../Text';

import classes from './ProgressPoints.module.scss';

interface IProps {
  titleObg: { title: string }[];
  maxStep: number;
  currentStep: number;
}

export function ProgressPoints({ titleObg, maxStep, currentStep }: IProps) {
  const oneStepWidth = 760 / maxStep;

  const step = titleObg.map((item, index) => (
    <div className={classes.progress__step}>
      <div
        className={cx(classes.progress__point, {
          [classes.progress__point_active]: currentStep - 1 >= index,
        })}
        style={{
          width: `${oneStepWidth}px`,
        }}
      />
      <Text
        color={currentStep - 1 >= index ? 'black' : 'gray70'}
        className={classes.progress__title}
      >
        {item.title}
      </Text>
    </div>
  ));

  return <div className={classes.progress}>{step}</div>;
}
