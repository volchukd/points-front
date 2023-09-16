import cx from 'clsx';

import { Text } from '../Text';

import ImgCheck from './Mark.png';

import classes from './ProgressPoints.module.scss';

interface IProps {
  steps: {
    title: string;
    count: number;
    progress?: number;
  }[];
  maxStep: number;
}

export function ProgressPoints({ steps, maxStep }: IProps) {
  const oneStepWidth = 760 / maxStep;

  const subStep = (sub: number, progress: number, width: number) => {
    const subitem = [];
    let currentProgres = progress;
    for (let i = 1; i <= sub; i += 1) {
      subitem.push(
        <div
          key={i}
          className={cx(classes.progress__point, {
            [classes.progress__point_active]: currentProgres > 0,
          })}
          style={{
            width: `${width}px`,
          }}
        />,
      );
      currentProgres -= 1;
    }

    return subitem;
  };

  const step = steps.map((item) => {
    const oneStep = oneStepWidth / item.count;
    const currentProgress = item.progress ? item.progress : 0;
    return (
      <div className={classes.progress__step}>
        <div
          className={classes.progress__substeps}
          // className={cx(classes.progress__substeps, {
          //   [classes.progress__point_end]: item.progress === item.count,
          // })}
          style={{
            width: `${oneStepWidth}px`,
          }}
        >
          {subStep(item.count, currentProgress, oneStep)}
          {item.progress === item.count ? (
            <div className={classes.progress__point_end}>
              <img src={ImgCheck.src} alt="check" />
            </div>
          ) : null}
        </div>
        <div>
          <Text
            color={item.progress ? 'black' : 'gray70'}
            className={classes.progress__title}
          >
            {item.title}
          </Text>
        </div>
      </div>
    );
  });

  return <div className={classes.progress}>{step}</div>;
}
