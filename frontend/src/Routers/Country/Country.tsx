import React from 'react';
import { Header } from '../../OnBoarding/Header/Header';
import classes from './Country.module.scss';
import { countryCards } from '../../mockData';
import { CountryCard } from '../../CountryCard';

const cards = countryCards.map((item) => (
  <CountryCard
    key={item.id}
    countryName={item.countryName}
    countryEnglishName={item.countryEnglishName}
    townName={item.townName}
    imageUrl={item.imageUrl}
    parameters={item.parameters}
  />
));

export function Country() {
  return (
    <div className={classes.country}>
      <Header text="Страна" />
      <div className={classes.country__container}>
        {cards}
      </div>
    </div>
  );
}
