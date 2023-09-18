'use client';

import { countriesInfo } from '@/app/onboarding/config';
import { ChooseCountry } from '@/components/UI/organisms/OnBoarding/ChooseCountry';

export default function Page() {
  return <ChooseCountry countriesInfo={countriesInfo} />;
}
