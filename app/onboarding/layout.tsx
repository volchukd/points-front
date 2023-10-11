'use client';

import React, { useEffect, useState } from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { nestedFormQuestionsArr } from '@/app/onboarding/config';
import { EOnBoardingNavLinks } from '@/common/types/onBoarding';
import { ProgressBar } from '@/components/UI/atoms/ProgressBar';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './layout.module.scss';

interface IProps {
  children: React.ReactNode;
}

export default function OnBoardingLayout({ children }: IProps) {
  const router = useRouter();

  const { progress } = useGetProgress();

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

function useGetProgress() {
  const [progress, setProgress] = useState(0);

  const searchParams = useSearchParams();

  const pathname = usePathname();

  useEffect(() => {
    // questions length + country choose + residence permit choose
    const baseProgressStep = 100 / (nestedFormQuestionsArr.length + 2);

    const activeQuestionStep = +`${searchParams.get('step') ?? 0}`;

    if (
      pathname.includes(EOnBoardingNavLinks.chooseCountry) ||
      pathname.includes(EOnBoardingNavLinks.chooseResidencePermit)
    ) {
      setProgress(baseProgressStep);
    }

    if (pathname.includes(EOnBoardingNavLinks.questions)) {
      const questionsProgress =
        baseProgressStep * 2 + baseProgressStep * activeQuestionStep;

      setProgress(questionsProgress);
    }
  }, [pathname, searchParams]);

  return {
    progress,
  };
}
