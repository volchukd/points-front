'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import { nestedFormQuestionsArr } from '@/app/onboarding/config';
import { OnBoardingQuestions } from '@/components/UI/organisms/OnBoarding/OnBoardingQuestions';

export default function Page() {
  // const pathname = usePathname();

  const searchParams = useSearchParams();

  const router = useRouter();

  const activeStep = +`${searchParams.get('step') ?? '0'}`;

  const formAdditionalHandleSubmit = () => {
    // const newActiveStep =
    //   nestedFormQuestionsArr.length - 1 === activeStep
    //     ? activeStep
    //     : activeStep + 1;

    router.push(`/registration`);
  };

  return (
    <OnBoardingQuestions
      formQuestion={nestedFormQuestionsArr[activeStep]}
      formAdditionalHandleSubmit={formAdditionalHandleSubmit}
    />
  );
}
