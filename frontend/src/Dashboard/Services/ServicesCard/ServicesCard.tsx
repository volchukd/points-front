import React from 'react';

import classes from './ServicesCard.module.scss';

interface ServicesCardProps {
  imageUrl: string;
  text: string;
}

export function ServicesCard({ imageUrl, text }: ServicesCardProps) {
  return (
    <button type="button" className={classes.servicesCard}>
      <div className={classes.servicesCard__thumbnail}>
        <img src={imageUrl} alt={text} />
      </div>
      <div className={classes.servicesCard__description}>{text}</div>
    </button>
  );
}
