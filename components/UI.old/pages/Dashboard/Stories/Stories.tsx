import cn from 'classnames';
import Image from 'next/image';
import React from 'react';

import classes from './Stories.module.scss';

interface StoriesProps {
  img: string;
  isActive: boolean;
}

export function Stories({ img, isActive }: StoriesProps) {
  return (
    <div
      className={cn(classes.stories, {
        [classes.stories__viewed]: !isActive,
      })}
    >
      <div className={classes.stories__item}>
        <Image src={img} alt="Stories" width={88} height={88} />
      </div>
    </div>
  );
}
