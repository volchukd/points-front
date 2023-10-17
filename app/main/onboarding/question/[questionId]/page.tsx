'use client';

import { useRouter } from 'next/navigation';

import {
  nestedFormQuestionsArr,
  onBoardingPagesWithOrder,
} from '@/app/main/onboarding/config';
import { useNavigateOnboarding } from '@/common/hooks/useNavigateOnboarding';
import { OnBoardingQuestions } from '@/components/UI/organisms/OnBoarding/OnBoardingQuestions';

interface IProps {
  params: {
    questionId: string;
  };
}

export default function Page({ params: { questionId } }: IProps) {
  const router = useRouter();

  const { nextPageLink } = useNavigateOnboarding({
    pagesWithOrder: onBoardingPagesWithOrder,
  });

  const formAdditionalHandleSubmit = () => {
    router.push(nextPageLink);
  };

  const activeQuestion = nestedFormQuestionsArr.find(
    (question) => question.id === questionId,
  );

  return (
    <>
      {activeQuestion ? (
        <OnBoardingQuestions
          formQuestion={activeQuestion}
          formAdditionalHandleSubmit={formAdditionalHandleSubmit}
        />
      ) : (
        <>no question find / routing error</>
      )}
      <div />
    </>
  );
}
