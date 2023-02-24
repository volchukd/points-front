import React from 'react';

import classes from './Actual.module.scss';
import { ActualData } from '../MediaPageInterfaces';
import { Slider } from '../../common/Slider';
import { ActualCard } from '../../common/ActualCard';

interface Props {
  actualCardsData: ActualData[];
}

export function Actual(
  {
    actualCardsData,
  }: Props,
) {
  const actualCards = actualCardsData.map((actual) => (
    <ActualCard
      key={actual.id}
      imageUrl={actual.imageUrl}
      text={actual.text}
    />
  ));
  return (
    <div className={classes.actual}>
      <Slider elements={actualCards} />
    </div>
  );
}
