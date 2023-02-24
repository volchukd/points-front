import React from 'react';

import classes from './Countries.module.scss';
import { BigInfoCard } from '../../common/BigInfoCard';
import montenegro from '../../mockData/images/allImage.jpg';

const tags = ['Переезд', 'Грузия'];

export function Countries() {
  return (
    <div className={classes.countries}>
      <BigInfoCard
        title="Здесь будет чуть сложнее, но дешево (относительно) и дожди всего 6 дней в году."
        img={montenegro}
        tags={tags}
      />
    </div>
  );
}
