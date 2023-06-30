import React from 'react';
import classNames from 'classnames';

import classes from './Tag.module.scss';

interface Props {
  withBackground: boolean;
  text: string;
}

export function Tag({ withBackground, text }: Props) {
  return (
    <div
      className={classNames(classes.tag, {
        [classes.tag_bold]: withBackground,
      })}
    >
      {text}
    </div>
  );
}
