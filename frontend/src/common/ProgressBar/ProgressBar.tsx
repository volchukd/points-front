import React from 'react';

import classes from './ProgressBar.module.scss';

interface Props {
  progress: number;
}

export function ProgressBar({ progress }: Props) {
  let validProgress = progress;
  if (validProgress > 100) {
    validProgress = 100;
  } else if (validProgress < 0) {
    validProgress = 0;
  }
  return (
    <div className={classes.progressbar} style={{ width: `${validProgress}%` }}>
      <div className={classes.progressbar__line} style={{ width: `${10000 / validProgress}%` }} />
    </div>
  );
}
