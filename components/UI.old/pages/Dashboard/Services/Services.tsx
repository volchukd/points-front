import React from 'react';

import { Slider } from '@/components/UI.old/core/Slider';

import classes from './Services.module.scss';
import { ServicesCard } from './ServicesCard/ServicesCard';

interface ServicesProps {
  data: {
    id: string;
    imageUrl: string;
    text: string;
  }[];
}

export function Services({ data }: ServicesProps) {
  const cards = data.map((item) => (
    <ServicesCard imageUrl={item.imageUrl} text={item.text} key={item.id} />
  ));

  return (
    <div>
      <h2 className={classes.services__header}>Услуги</h2>
      <Slider elements={cards} />
    </div>
  );
}
