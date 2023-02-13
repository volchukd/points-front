import React from 'react';

import classes from './ProgressBar.module.scss';

type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
  ? Acc[number] : Enumerate<N, [...Acc, Acc['length']]>

interface ProgressBarProps {
  progress: Enumerate<101>
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className={classes.progressbar} style={{ width: `${progress}%` }}>
      <div className={classes.progressbar__line} style={{ width: `${10000 / progress}%` }} />
    </div>
  );
}
