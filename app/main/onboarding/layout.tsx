'use client';

import React, { useEffect, useState } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { onBoardingPagesWithOrder } from '@/app/main/onboarding/config';
import { IOnboardingPageWithOrder } from '@/common/types/onBoarding';
import { ProgressBar } from '@/components/UI/atoms/ProgressBar';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './layout.module.scss';

interface IProps {
  children: React.ReactNode;
}

export default function OnBoardingLayout({ children }: IProps) {
  const router = useRouter();

  const { progress } = useGetProgress(onBoardingPagesWithOrder);

  const onBack = () => router.back();

  return (
    <div className={classes.layout}>
      <div className={classes.layout__nav}>
        <TopNavBar title="Квест: Переезд" onBack={() => onBack()} />
      </div>

      <div className={classes.layout__progress}>
        <ProgressBar progress={progress} transitionTime={0.25} />
      </div>

      <div className={classes.layout__content}>{children}</div>
    </div>
  );
}

function useGetProgress(pages: IOnboardingPageWithOrder[]) {
  const [progress, setProgress] = useState(0);

  const pathName = usePathname();

  const splitPathName = pathName.split('/');

  const normalizedPathName = [...splitPathName]
    .splice(0, splitPathName.length - 1)
    .join('/');

  const currentPage = pages.find(
    (page) =>
      page.link.endsWith(pathName) || page.link.endsWith(normalizedPathName),
  );

  useEffect(() => {
    const currentProgress = (100 / pages.length) * (currentPage?.order ?? 0);
    setProgress(currentProgress);
  }, [currentPage, pages]);

  return {
    progress,
  };
}
