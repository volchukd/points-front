'use client';

import { useRouter } from 'next/navigation';

import {
  countriesInfo,
  onBoardingPagesWithOrder,
} from '@/app/main/onboarding/config';
import { useNavigateOnboarding } from '@/common/hooks/useNavigateOnboarding';
import { ChooseCountry } from '@/components/UI/organisms/OnBoarding/ChooseCountry';

export default function Page() {
  const router = useRouter();

  const { nextPageLink } = useNavigateOnboarding({
    pagesWithOrder: onBoardingPagesWithOrder,
  });

  const countryCardHandleClick = (countryId: string) => {
    localStorage.setItem('country', countryId);

    router.push(nextPageLink);
  };

  return (
    <ChooseCountry
      countriesInfo={countriesInfo}
      countryCardHandleClick={countryCardHandleClick}
    />
  );
}
