import React, { Fragment } from 'react';

import { FormProvider, useForm } from 'react-hook-form';

import { IFormQuestion } from '@/common/types/formTypes';
import { Button } from '@/components/UI/atoms/Button';
import { Text } from '@/components/UI/atoms/Text';
import { OnBoardingFormField } from '@/components/UI/molecules/OnBoardingFormField';

import classes from './OnBoardingQuestionForm.module.scss';

interface IProps {
  formQuestion: IFormQuestion;
  formAdditionalHandleSubmit?: () => void;
}

export function OnBoardingQuestionForm({
  formQuestion,
  formAdditionalHandleSubmit,
}: IProps) {
  const useFormMethods = useForm<any>({
    defaultValues: formQuestion.answers,
  });

  const { control, handleSubmit, formState } = useFormMethods;

  const formFields = formQuestion.answers.map((formField) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const formComponent = OnBoardingFormField(false, formField, { control });
    return <Fragment key={formField.id}>{formComponent}</Fragment>;
  });

  const formHandleSubmit = (data: any) => {
    console.log(data);
    if (formAdditionalHandleSubmit) {
      formAdditionalHandleSubmit();
    }
  };

  return (
    <FormProvider {...useFormMethods}>
      <form
        // eslint-disable-next-line @typescript-eslint/no-misused-promises
        onSubmit={handleSubmit((data) => formHandleSubmit(data))}
        className={classes.form}
      >
        <div className={classes.form__content}>
          <Text as="h2" variant="h2">
            {formQuestion.title}
          </Text>

          <div className={classes.form__fields}>{formFields}</div>
        </div>

        <div className={classes.form__button}>
          <Button
            text="Далее"
            type="submit"
            disabled={
              !formState.isDirty && !Object.keys(formState.errors).length
            }
          />
        </div>
      </form>
    </FormProvider>
  );
}
