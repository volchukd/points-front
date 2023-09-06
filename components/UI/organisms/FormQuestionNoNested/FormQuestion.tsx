import React, { Fragment } from 'react';

// import classes from './FormQuestion.module.scss';
import { FormProvider, UseControllerProps, useForm } from 'react-hook-form';

import { FormField } from '@/common/hooks/formField';
import {
  IFormFieldNested,
  IFormQuestionNested,
} from '@/common/types/formTypes';
import { FieldBackground } from '@/components/UI/atoms/FieldBackground';
import { nestedFormQuestionObj } from '@/components/UI/organisms/FormQuestionNoNested/config';

interface IProps {
  formQuestion: IFormQuestionNested;
}

export function FormQuestion({ formQuestion }: IProps) {
  const useFormMethods = useForm<any>({
    defaultValues: formQuestion.answers,
  });

  const { control, handleSubmit } = useFormMethods;

  const formFields = nestedFormQuestionObj.answers.map((formField) => {
    const formComponent = getFormComponent(formField, { control });
    return <div>{formComponent}</div>;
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

function getFormComponent(
  formField: IFormFieldNested,
  controls: Omit<UseControllerProps, 'name'>,
) {
  const formFieldComponent = FormField(formField, controls);
  const newField = (
    <div>
      {formFieldComponent}
      {formField.childrenFields && formField.childrenFields.length ? (
        <>
          {formField.childrenFields.map((childrenField) => (
            <Fragment key={childrenField.id}>
              {getFormComponent(childrenField, controls)}
            </Fragment>
          ))}
        </>
      ) : null}
    </div>
  );

  return <FieldBackground field={newField} />;
}
