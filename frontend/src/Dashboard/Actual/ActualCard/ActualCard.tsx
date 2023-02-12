import React from 'react';

import classes from './ActualCard.module.scss';

interface ActualCardProps {
  imageUrl: string;
  text: string;
}

export function ActualCard({ imageUrl, text }: ActualCardProps) {
  return (
    <button type="button" className={classes.actualCard}>
      <div className={classes.actualCard__thumbnail}>
        <img src={imageUrl} alt={text} />
      </div>
      <div className={classes.actualCard__description}>{text}</div>
    </button>
  );
}
