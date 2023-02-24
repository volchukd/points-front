import React from 'react';
import { Slider } from '../../common/Slider';
import { ActualCard } from '../../common/ActualCard';
import classes from './Actual.module.scss';

interface ActualData {
  id: string;
  imageUrl: string;
  text: string;
}

interface ActualProps {
  data: ActualData[];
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
