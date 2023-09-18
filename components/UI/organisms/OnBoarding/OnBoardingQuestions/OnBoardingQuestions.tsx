import React from 'react';

import { IFormQuestion } from '@/common/types/formTypes';
import { OnBoardingQuestionForm } from '@/components/UI/organisms/OnBoardingQuestionForm';

interface IProps {
  formQuestion: IFormQuestion;
  formAdditionalHandleSubmit?: () => void;
}

export function OnBoardingQuestions({
  formQuestion,
  formAdditionalHandleSubmit,
}: IProps) {
  return (
    <OnBoardingQuestionForm
      formQuestion={formQuestion}
      formAdditionalHandleSubmit={formAdditionalHandleSubmit}
    />
  );
}
