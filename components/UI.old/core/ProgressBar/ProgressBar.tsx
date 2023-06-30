import React from 'react';
import classNames from 'classnames';
import classes from './ProgressBar.module.scss';

interface Props {
  progress: number;
  maxProgress?: number;
  className?: string;
  transitionTime?: number;
}

export function ProgressBar({
  progress,
  maxProgress,
  className,
  transitionTime,
}: Props) {
  const validProgress = getProgressFromMaxProgress(progress, maxProgress);

  const transition = transitionTime ? `width ${transitionTime}s` : undefined;

  return (
    <div
      className={classNames(classes.progressbar, className)}
      style={{
        width: `${validProgress}%`,
        transition,
      }}
    >
      <div
        className={classes.progressbar__line}
        style={{
          width: `${10000 / validProgress}%`,
          transition,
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
