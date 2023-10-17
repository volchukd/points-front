'use client';

import React from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { onBoardingPagesWithOrder } from '@/app/main/onboarding/config';
import { useNavigateOnboarding } from '@/common/hooks/useNavigateOnboarding';
import { Button } from '@/components/UI/atoms/Button';

import classes from './residencePermitInfoLayout.module.scss';

interface IProps {
  children: React.ReactNode;
  params: {
    residencePermitId: string;
  };
}

export default function ResidencePermitInfoLayout({
  children,
  params: { residencePermitId },
}: IProps) {
  const searchParams = useSearchParams();

  const router = useRouter();

  const { nextPageLink } = useNavigateOnboarding({
    pagesWithOrder: onBoardingPagesWithOrder,
    slug: residencePermitId,
  });

  const saveAnswers = () => {
    const countryId = searchParams.get('country');

    localStorage.setItem(
      'onboarding',
      JSON.stringify({
        country: countryId,
        residence: residencePermitId,
      }),
    );
  };

  const buttonHandleClick = () => {
    saveAnswers();
    router.push(nextPageLink);
  };

  return (
    <div className={classes.residencePermitInfo}>
      {children}

      <Button
        text="Выбрать"
        onClick={() => {
          buttonHandleClick();
        }}
      />
    </div>
  );
}
