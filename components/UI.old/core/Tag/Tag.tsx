import React from 'react';
import cn from 'classnames';

import classes from './Tag.module.scss';

interface Props {
  withBackground: boolean;
  text: string;
}

export function Tag(
  {
    withBackground,
    text,
  }: Props,
) {
  return (
    <div
      className={cn(classes.tag, {
        [classes.tag_bold]: withBackground,
      })}
    >
      {text}
    </div>
  );
}
