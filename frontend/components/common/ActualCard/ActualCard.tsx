import React from 'react';

import classes from './ActualCard.module.scss';

interface ActualCardProps {
  imageUrl: string;
  text: string;
  action?: () => void;
}

export function ActualCard({ imageUrl, text, action }: ActualCardProps) {
  return (
    <button type="button" className={classes.actualCard} onClick={action ? () => action() : undefined}>
      <div className={classes.actualCard__thumbnail}>
        <img src={imageUrl?.src} alt={text} />
      </div>
      <div className={classes.actualCard__description}>
        <span
          className={classes.actualCard__descriptionText}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </div>
    </button>
  );
}
