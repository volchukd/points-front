import React from 'react';
import { Slider } from '../../common/Slider';

import classes from './Actual.module.scss';

interface ActualCardProps {
  img: string;
  description: string;
  event: () => void;
}

function ActualCard({ img, description, event }: ActualCardProps) {
  return (
    <button type="button" className={classes['actual-card']} onClick={() => event()}>
      <div className={classes['actual-card__thumbnail']}>
        <img src={img} alt={description} />
      </div>
      <div className={classes['actual-card__description']}>{description}</div>
    </button>
  );
}

interface ActualProps {
  data: ActualCardProps[];
}

export function Actual({ data }: ActualProps) {
  const cards = data.map((item) => (
    <ActualCard
      img={item.img}
      description={item.description}
      event={item.event}
    />
  ));

  return (
    <div>
      <h2 className={classes.actual__header}>Актуальное</h2>
      <Slider elements={cards} />
    </div>
  );
}
