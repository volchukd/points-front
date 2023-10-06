'use client';

import React from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import {
  EOnBoardingNavLinks,
  nestedFormQuestionsArr,
} from '@/app/onboarding/config';
import { ProgressBar } from '@/components/UI/atoms/ProgressBar';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './layout.module.scss';

interface IProps {
  children: React.ReactNode;
}

export default function OnBoardingLayout({ children }: IProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeStep = +`${searchParams.get('step') ?? 0}`;

  const progress = pathname.includes(EOnBoardingNavLinks.chooseCountry)
    ? 0
    : 100 / (nestedFormQuestionsArr.length / (activeStep + 1));

  const onBack = () => router.back();

  return (
    <div className={classes.layout}>
      <TopNavBar title="Переезд" onBack={() => onBack()} />

      <div className={classes.layout__progress}>
        <ProgressBar progress={progress} transitionTime={0.25} />
      </div>

      <div className={classes.layout__content}>{children}</div>
    </div>
  );
}
