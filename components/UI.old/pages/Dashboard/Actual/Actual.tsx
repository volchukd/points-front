import React from 'react';
import { Slider } from '@/components/UI.old/core/Slider';
import { ActualCard } from '@/components/UI.old/core/ActualCard';
import classes from './Actual.module.scss';

interface ActualData {
  id: string;
  imageUrl: string;
  title: string;
}

interface ActualProps {
  data: ActualData[];
}

export function Actual({ data }: ActualProps) {
  const cards = data.map((item) => (
    <ActualCard
      imageUrl={item.imageUrl}
      text={item.title}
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
