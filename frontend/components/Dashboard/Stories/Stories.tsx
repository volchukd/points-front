import React from 'react';
import cn from 'classnames';

import classes from './Stories.module.scss';

interface StoriesProps {
  img: string;
  isActive: boolean;
}

export function Stories({ img, isActive }: StoriesProps) {
  return (
    <div className={cn(classes.stories, { [classes.stories__viewed]: !isActive })}>
      <div className={classes.stories__item}>
        <img src={img?.src} alt="Stories" />
      </div>
    </div>
  );
}
