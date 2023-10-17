'use client';

import { useRouter } from 'next/navigation';

import { onBoardingPagesWithOrder } from '@/app/main/onboarding/config';
import { useNavigateOnboarding } from '@/common/hooks/useNavigateOnboarding';
import { Country } from '@/components/UI/organisms/Country';

interface IProps {
  params: {
    countryId: string;
  };
}

export default function Page({ params: { countryId } }: IProps) {
  const { nextPageLink } = useNavigateOnboarding({
    pagesWithOrder: onBoardingPagesWithOrder,
    slug: countryId,
  });

  const router = useRouter();

  const residencePermitHandleClick = (residencePermitId: string) => {
    localStorage.setItem('residencePermitId', residencePermitId);
    router.push(nextPageLink);
  };

  return (
    <Country
      id={countryId}
      residencePermitHandleClick={residencePermitHandleClick}
    />
  );
}
