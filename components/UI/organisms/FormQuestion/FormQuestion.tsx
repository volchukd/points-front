import React from 'react';

// import classes from './FormQuestion.module.scss';
import { useGetFormField } from '@/common/hooks/useGetFormField';
import { IFormQuestion } from '@/common/types/formTypes';

interface IProps {
  formQuestion: IFormQuestion;
}

export function FormQuestion({ formQuestion }: IProps) {
  const formFields = formQuestion.answers.map((formField) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const field = useGetFormField(formField);
    return <div key={formField.id}>{field}</div>;
  });

  return (
    <div>
      {formQuestion.title}
      {formFields}
    </div>
  );
}
