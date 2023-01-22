import React from 'react';
import { Slider } from '../../common/Slider';

import classes from './Services.module.scss';

interface ServicesCardProps {
  img: string;
  description: string;
  // event: () => void;
}

function ServicesCard({ img, description }: ServicesCardProps) {
  return (
    <button type="button" className={classes['services-card']}>
      <div className={classes['services-card__thumbnail']}>
        <img src={img} alt={description} />
      </div>
      <div className={classes['services-card__description']}>{description}</div>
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
      img={item.img}
      description={item.description}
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
