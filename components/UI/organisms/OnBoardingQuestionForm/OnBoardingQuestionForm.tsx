import React from 'react';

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
  //! any используется, потому что форма собирается динамически и мы не можем знать какие инпуты придут с бека

  //* Подумать над динамическим созданием объекта для формы созданием
  const useFormMethods = useForm();

  const { control, getValues, formState } = useFormMethods;

  const formFields = formQuestion.answers.map((formField) => (
    <OnBoardingFormField
      key={formField.id}
      isSubfield={false}
      formField={formField}
      controls={{ control }}
    />
  ));

  const formHandleSubmit = () => {
    // console.log(formState.isValid);
    console.log(getValues());
    if (formAdditionalHandleSubmit) {
      formAdditionalHandleSubmit();
    }
  };

  return (
    <FormProvider {...useFormMethods}>
      <form
        onSubmit={(event) => {
          event.preventDefault();

          formHandleSubmit();
        }}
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
