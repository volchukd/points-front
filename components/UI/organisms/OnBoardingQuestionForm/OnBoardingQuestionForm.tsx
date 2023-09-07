import React, { Fragment } from 'react';

// import classes from './FormQuestion.module.scss';
import { FormProvider, useForm } from 'react-hook-form';

import { useGetFormField } from '@/common/hooks/Form/useGetFormField';
import { IFormQuestion } from '@/common/types/formTypes';

interface IProps {
  formQuestion: IFormQuestion;
}

export function OnBoardingQuestionForm({ formQuestion }: IProps) {
  const useFormMethods = useForm<any>({
    defaultValues: formQuestion.answers,
  });

  const { control, handleSubmit } = useFormMethods;

  const formFields = formQuestion.answers.map((formField) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const formComponent = useGetFormField(false, formField, { control });
    return <Fragment key={formField.id}>{formComponent}</Fragment>;
  });

  return (
    <FormProvider {...useFormMethods}>
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <form onSubmit={handleSubmit((data) => console.log(data))}>
        {formQuestion.title}

        {formFields}

        <input type="submit" />
      </form>
    </FormProvider>
  );
}
