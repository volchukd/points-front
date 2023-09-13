import React, { Fragment } from 'react';

import { FormProvider, useForm } from 'react-hook-form';

import { IFormQuestion } from '@/common/types/formTypes';
import { Button } from '@/components/UI/atoms/Button';
import { Text } from '@/components/UI/atoms/Text';
import { OnBoardingFormField } from '@/components/UI/molecules/OnBoardingFormField';

import classes from './OnBoardingQuestionForm.module.scss';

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
    const formComponent = OnBoardingFormField(false, formField, { control });
    return <Fragment key={formField.id}>{formComponent}</Fragment>;
  });

  return (
    <FormProvider {...useFormMethods}>
      <form
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        onSubmit={handleSubmit((data) => console.log(data))}
        className={classes.form}
      >
        <Text as="h2" variant="h2">
          {formQuestion.title}
        </Text>

        <div className={classes.form__fields}>{formFields}</div>

        <Button text="Далее" type="submit" />
      </form>
    </FormProvider>
  );
}
