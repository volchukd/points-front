import React from 'react';
import cn from 'classnames';

import classes from './Stories.module.scss';

interface StoriesProps {
  img: string;
  description: string;
  active: boolean;
}

export function Stories({ img, active, description }: StoriesProps) {
  return (
    <div className={cn(classes.stories, { [classes.stories__viewed]: !active })}>
      <div className={classes.stories__item}>
        <img src={img} alt={description || 'Stories'} />
      </div>
    </div>
  );
}
