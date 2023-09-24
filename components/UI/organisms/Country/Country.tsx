import React, { useState } from 'react';

import { ICountry } from '@/common/types/country';
import { Button } from '@/components/UI/atoms/Button';
import { About } from '@/components/UI/organisms/Country/About';
import { ResidencePermit } from '@/components/UI/organisms/Country/ResidencePermit';
import { countries } from '@/components/UI/organisms/Country/config';

import classes from './Country.module.scss';

interface IProps {
  id: string;
}

export function Country({ id }: IProps) {
  const currentCountry = countries.find((country) => country.id === id);

  const noCountryBlock = <>Нет страны</>;

  return (
    <div className={classes.country}>
      {currentCountry ? <CountryBlock {...currentCountry} /> : noCountryBlock}
    </div>
  );
}

function CountryBlock(country: ICountry) {
  const { image, name, residencePermits, about } = country;

  const [isAboutInfoVisible, setIsAboutInfoVisible] = useState(false);

  const residencePermitsList = residencePermits.map((residencePermit) => (
    <ResidencePermit residencePermitCard={residencePermit} />
  ));

  return (
    <>
      <img className={classes.country__image} src={image} alt={name} />

      <Button
        text="Переключить"
        onClick={() => setIsAboutInfoVisible(!isAboutInfoVisible)}
      />

      <div className={classes.country__content}>
        {isAboutInfoVisible ? (
          <About aboutCountry={about} />
        ) : (
          residencePermitsList
        )}
      </div>
    </>
  );
}
