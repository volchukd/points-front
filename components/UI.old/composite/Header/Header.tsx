import React from 'react';
import cn from 'classnames';

import classes from './Header.module.scss';

import Arrow from './arrow.svg';

interface Props {
  text: string | React.ReactNode;
  onBack?: () => void;
  className?: string;
}

export function Header({ text, onBack, className }: Props) {
  return (
    <div className={cn(classes.header, className)}>
      <button type="button" className={classes.header__back} onClick={onBack}>
        {onBack ? <Arrow /> : null}
      </button>
      <span className={classes.header__text}>
        {text}
      </span>
    </div>
  );
}
