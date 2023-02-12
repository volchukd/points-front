import React from 'react';
import { Slider } from '../../common/Slider';
import { ActualCard } from './ActualCard/ActualCard';
import classes from './Actual.module.scss';

interface ActualProps {
  data: {
    id: string;
    imageUrl: string;
    text: string;
  }[];
}

export function Actual({ data }: ActualProps) {
  const cards = data.map((item) => (
    <ActualCard
      imageUrl={item.imageUrl}
      text={item.text}
      key={item.id}
    />
  ));

  return (
    <div>
      <h2 className={classes.actual__header}>Актуальное</h2>
      <Slider elements={cards} />
    </div>
  );
}
