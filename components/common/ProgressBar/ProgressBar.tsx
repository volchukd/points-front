import React from 'react';
import cs from 'classnames';
import classes from './ProgressBar.module.scss';

interface Props {
  progress: number;
  maxProgress?: number;
  className?: string;
  transitionTime?: number;
}

export function ProgressBar(
  {
    progress,
    maxProgress,
    className,
    transitionTime,
  }: Props,
) {
  const validProgress = getProgressFromMaxProgress(
    progress,
    maxProgress,
  );

  return (
    <div
      className={cs(classes.progressbar, className)}
      style={{
        width: `${validProgress}%`,
        ...(transitionTime && {
          transition: `width ${transitionTime}s`
        })
      }}
    >
      <div
        className={classes.progressbar__line}
        style={{
          width: `${10000 / validProgress}%`,
          ...(transitionTime && {
            transition: `width ${transitionTime}s`
          }),
        }}
      />
    </ div>
  );
}

function getProgressFromMaxProgress(
  currentProgress: number,
  maxProgress?: number,
) {
  if (maxProgress) {
    return Math.round((currentProgress / maxProgress) * 100);
  }
  return currentProgress;
}
