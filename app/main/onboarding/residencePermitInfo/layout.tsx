'use client';

import React from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/UI/atoms/Button';

import classes from './residencePermitInfoLayout.module.scss';

interface IProps {
  children: React.ReactNode;
}

export default function ResidencePermitInfoLayout({ children }: IProps) {
  const searchParams = useSearchParams();

  const router = useRouter();

  const saveAnswers = () => {
    const countryId = searchParams.get('country');
    const residencePermitId = searchParams.get('residence');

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
    router.push('/onboarding/questions');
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
