import React from 'react';
import { Slider } from '../../common/Slider';

import classes from './Services.module.scss';

interface ServicesCardProps {
  img: string;
  description: string;
  event: () => void;
}

function ServicesCard({ img, description, event }: ServicesCardProps) {
  return (
    <button type="button" className={classes['services-card']} onClick={() => event()}>
      <div className={classes['services-card__thumbnail']}>
        <img src={img} alt={description} />
      </div>
      <div className={classes['services-card__description']}>{description}</div>
    </button>
  );
}

interface ServicesProps {
  data: ServicesCardProps[];
}

export function Services({ data }: ServicesProps) {
  const cards = data.map((item) => (
    <ServicesCard
      img={item.img}
      description={item.description}
      event={item.event}
    />
  ));

  return (
    <div>
      <h2 className={classes.services__header}>Услуги</h2>
      <Slider elements={cards} />
    </div>
  );
}
