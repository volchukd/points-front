import React from 'react';
import cs from 'classnames';
import classes from './ProgressBar.module.scss';

interface Props {
  progress: number;
  maxProgress?: number;
  backgroundColor?: string;
  className?: string;
}

export function ProgressBar(
  {
    progress,
    maxProgress,
    backgroundColor = '#F1F7FF',
    className,
  }: Props,
) {
  const validProgress = getProgressFromMaxProgress(
    progress,
    maxProgress,
  );

  return (
    <div
      className={cs(classes.progressbar, className)}
      style={{ width: '100%' }}
    >
      <div
        className={classes.progressbar__line}
        style={{ width: '100%' }}
      />
      <div
        className={classes.progressbar__overlay}
        style={{
          width: `${100 - validProgress}%`,
          backgroundColor,
        }}
      />
    </div>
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
