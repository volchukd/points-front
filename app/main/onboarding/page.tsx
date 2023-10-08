'use client';

import Link from 'next/link';

import { countriesInfo, EOnBoardingNavLinks } from '@/app/onboarding/config';
import { ChooseCountry } from '@/components/UI/organisms/OnBoarding/ChooseCountry';

export default function Page() {
  return (
    <>
      <ChooseCountry countriesInfo={countriesInfo} />
      <Link href={EOnBoardingNavLinks.questions} />
    </>
  );
}
