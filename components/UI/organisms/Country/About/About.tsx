import React from 'react';

import { ICountryAbout } from '@/common/types/country';
import { Text } from '@/components/UI/atoms/Text';
import { AboutCountryParameter } from '@/components/UI/molecules/AboutCountryParameter';

import classes from './About.module.scss';

interface IProps {
  aboutCountry: ICountryAbout;
}

export function About({ aboutCountry }: IProps) {
  const parametersList = aboutCountry.parameters.map((aboutParameter) => (
    <AboutCountryParameter
      title={aboutParameter.title}
      parameter={aboutParameter.parameter}
    />
  ));

  return (
    <div className={classes.about}>
      <Text variant="large">{aboutCountry.description}</Text>

      <div className={classes.about__parameters}>{parametersList}</div>
    </div>
  );
}
