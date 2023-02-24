import React from 'react';

import { BigInfoCard } from '../../common/BigInfoCard';
import montenegro from '../../mockData/images/allImage.jpg';
import { ActualCard } from '../../common/ActualCard';
import { Slider } from '../../common/Slider';
import { ActualData } from '../MediaPageInterfaces';

import classes from './Countries.module.scss';

const tags = ['Переезд', 'Грузия'];

interface Props {
  countryStoriesData: ActualData[];
}

export function Countries(
  {
    countryStoriesData,
  }: Props,
) {
  const actualDataSlider = countryStoriesData.map((country) => (
    <ActualCard
      key={country.id}
      imageUrl={country.imageUrl}
      text={country.text}
    />
  ));

  const bigInfoSlider = [
    <BigInfoCard
      title="Здесь будет чуть сложнее, но дешево (относительно) и дожди всего 6 дней в году."
      img={montenegro}
      tags={tags}
    />,
  ];

  return (
    <div className={classes.countries}>

      <Slider elements={actualDataSlider} />

      <Slider elements={bigInfoSlider} />
    </div>
  );
}
