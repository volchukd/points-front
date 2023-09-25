import React from 'react';

import { useRouter } from 'next/navigation';

import { ICountryCardInfo } from '@/common/types';
import { CountryCard } from '@/components/UI/atoms/CountryCard/CountryCard';
import { Text } from '@/components/UI/atoms/Text';

import classes from './ChooseCountry.module.scss';

interface IProps {
  countriesInfo: ICountryCardInfo[];
}

export function ChooseCountry({ countriesInfo }: IProps) {
  const router = useRouter();

  const navigateToQuestions = (countryId: string) =>
    // router.replace('/onboarding/questions?step=0');
    router.replace(`/onboarding/country?id=${countryId}`);

  const countriesList = countriesInfo.map((country) => (
    <CountryCard
      {...country}
      key={country.id}
      onClick={() => navigateToQuestions(country.id)}
    />
  ));

  return (
    <div className={classes.chooseCountry}>
      <Text as="h2" variant="h2">
        Выберете страну
      </Text>

      {countriesList}
    </div>
  );
}
