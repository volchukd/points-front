'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { nestedFormQuestionsArr } from '@/app/onboarding/config';
import { OnBoardingQuestions } from '@/components/UI/organisms/OnBoarding/OnBoardingQuestions';

export default function Page() {
  const pathname = usePathname();

  const searchParams = useSearchParams();

  const router = useRouter();

  const activeStep = +`${searchParams.get('step') ?? '0'}`;
  const formAdditionalHandleSubmit = () => {
    if (activeStep === nestedFormQuestionsArr.length - 1) {
      // router.push('/register');
    } else {
      const newActiveStep =
        nestedFormQuestionsArr.length - 1 === activeStep
          ? activeStep
          : activeStep + 1;

      router.push(`${pathname}?step=${newActiveStep}`);
    }
  };

  return (
    <OnBoardingQuestions
      formQuestion={nestedFormQuestionsArr[activeStep]}
      formAdditionalHandleSubmit={formAdditionalHandleSubmit}
    />
  );
}
