import React from 'react';
import { Slider } from '../../common/Slider';

import classes from './Services.module.scss';

interface ServicesCardProps {
  imageUrl: string;
  text: string;
  // event: () => void;
}

function ServicesCard({ imageUrl, text }: ServicesCardProps) {
  return (
    <button type="button" className={classes['services-card']}>
      <div className={classes['services-card__thumbnail']}>
        <img src={imageUrl} alt={text} />
      </div>
      <div className={classes['services-card__description']}>{text}</div>
    </button>
  );
}

interface ServicesCardData extends ServicesCardProps {
  id: string;
}

interface ServicesProps {
  data: ServicesCardData[];
}

export function Services({ data }: ServicesProps) {
  const cards = data.map((item) => (
    <ServicesCard
      imageUrl={item.imageUrl}
      text={item.text}
      key={item.id}
      // event={item.event}
    />
  ));

  return (
    <div>
      <h2 className={classes.services__header}>Услуги</h2>
      <Slider elements={cards} />
    </div>
  );
}
