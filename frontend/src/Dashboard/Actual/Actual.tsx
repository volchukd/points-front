import React from 'react';
import { Slider } from '../../common/Slider';

import classes from './Actual.module.scss';

interface ActualCardProps {
  imageUrl: string;
  text: string;
  // event: () => void;
}

function ActualCard({ imageUrl, text }: ActualCardProps) {
  return (
    <button type="button" className={classes['actual-card']}>
      <div className={classes['actual-card__thumbnail']}>
        <img src={imageUrl} alt={text} />
      </div>
      <div className={classes['actual-card__description']}>{text}</div>
    </button>
  );
}

interface ActualCardData extends ActualCardProps {
  id: string;
}

interface ActualProps {
  data: ActualCardData[];
}

export function Actual({ data }: ActualProps) {
  const cards = data.map((item) => (
    <ActualCard
      imageUrl={item.imageUrl}
      text={item.text}
      key={item.id}
      // event={item.event}
    />
  ));

  return (
    <div>
      <h2 className={classes.actual__header}>Актуальное</h2>
      <Slider elements={cards} />
    </div>
  );
}
