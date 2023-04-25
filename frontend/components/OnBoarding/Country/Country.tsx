import React from 'react';
import { Header } from '../Header/Header';
import classes from './Country.module.scss';
import { countryCards } from '../../mockData';
import { CountryCard } from '../../CountryCard';

interface CountryProps {
  displayHeader?: boolean | React.ReactNode;
}

const cards = countryCards.map((item, index) => (
  <CountryCard
    key={item.id + index}
    countryName={item.countryName}
    countryEnglishName={item.countryEnglishName}
    townName={item.townName}
    imageUrl={item.imageUrl}
    parameters={item.parameters}
  />
));

export function Country({ displayHeader }: CountryProps) {
  return (
    <div className={classes.country}>
      {/* {displayHeader ? <Header text="Страна" /> : null} */}
      <div className={classes.country__container}>
        {cards}
      </div>
    </div>
  );
}

Country.defaultProps = { displayHeader: true };
