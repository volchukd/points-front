import React from 'react';

// import classes from './FormQuestion.module.scss';
import { UseControllerProps, useForm } from 'react-hook-form';

import { FormField } from '@/common/hooks/formField';
import { IFormField, IFormQuestion } from '@/common/types/formTypesNoNested';
import { FieldBackground } from '@/components/UI/atoms/FieldBackground';

interface IProps {
  formQuestion: IFormQuestion;
}

export function FormQuestion({ formQuestion }: IProps) {
  const { control, handleSubmit } = useForm<any>({
    defaultValues: formQuestion.answers,
  });

  const formFields = formQuestion.answers.map((formField) => {
    const formComponent = getFormComponent(formField, { control });
    return <div>{formComponent}</div>;
  });

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      {formQuestion.title}
      {formFields}
      <input type="submit" />
    </form>
  );
}

function getFormComponent(
  formField: IFormField,
  controls: Omit<UseControllerProps, 'name'>,
) {
  const newField = FormField(formField, controls);

  return <FieldBackground field={newField} />;
}
