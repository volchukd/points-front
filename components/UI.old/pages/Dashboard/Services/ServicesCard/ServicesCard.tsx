import Image from 'next/image';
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
        <Image src={imageUrl} alt={text} fill />
      </div>
      <div className={classes.servicesCard__description}>{text}</div>
    </button>
  );
}
