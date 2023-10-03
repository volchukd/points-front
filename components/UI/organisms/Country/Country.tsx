import React, { useState } from 'react';

import { useRouter } from 'next/navigation';

import { ICountry } from '@/common/types/country';
import { SegmentedControls } from '@/components/UI/molecules/SegmentedControls';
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
  const [isAboutInfoVisible, setIsAboutInfoVisible] = useState(false);

  const { id, image, name, residencePermits, about } = country;
  const router = useRouter();

  const residencePermitHandleClick = (residencePermitId: string) => {
    router.push(
      `/onboarding/residencePermitInfo?country=${id}&&residence=${residencePermitId}`,
    );
  };

  const residencePermitsList = residencePermits.map((residencePermit) => (
    <ResidencePermit
      residencePermitCard={residencePermit}
      residencePermitHandleCLick={() =>
        residencePermitHandleClick(residencePermit.id)
      }
    />
  ));

  return (
    <>
      <img className={classes.country__image} src={image} alt={name} />

      <SegmentedControls
        option1Text="Виды ВНЖ"
        option2Text="О Стране"
        onChange={() => setIsAboutInfoVisible(!isAboutInfoVisible)}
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
