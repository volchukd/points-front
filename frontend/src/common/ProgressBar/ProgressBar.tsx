import React from 'react';
import cs from 'classnames';
import classes from './ProgressBar.module.scss';

interface Props {
  progress: number;
  className?: string;
}

export function ProgressBar({ progress, className }: Props) {
  let validProgress = progress;
  if (validProgress > 100) {
    validProgress = 100;
  } else if (validProgress < 0) {
    validProgress = 0;
  }
  return (
    <div className={cs(classes.progressbar, className)} style={{ width: `${validProgress}%` }}>
      <div className={classes.progressbar__line} style={{ width: `${10000 / validProgress}%` }} />
    </div>
  );
}
