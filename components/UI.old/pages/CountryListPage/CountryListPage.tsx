import { countryCards } from '@/common/mockData.old';

import { CountryCard } from '../../section/CountryCard';

import classes from './CountryListPage.module.scss';

export function CountryListPage() {
  return (
    <div className={classes.country}>
      {/* <Header text="Страна" /> */}
      <div className={classes.country__container}>
        {countryCards.map((item) => (
          <CountryCard
            key={item.id}
            countryName={item.countryName}
            countryEnglishName={item.countryEnglishName}
            townName={item.townName}
            imageUrl={item.imageUrl}
            parameters={item.parameters}
          />
        ))}
      </div>
    </div>
  );
}
