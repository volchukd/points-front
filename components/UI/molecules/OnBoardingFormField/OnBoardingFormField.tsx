import React from 'react';

import { useController, UseControllerProps } from 'react-hook-form';

import { FormInput } from '@/common/hooks/FormInput';
import { IFormField } from '@/common/types/formTypes';
import { FieldBackground } from '@/components/UI/atoms/FieldBackground';
import { Text } from '@/components/UI/atoms/Text';

import classes from './OnBoardingFormField.module.scss';

interface IProps {
  isSubfield: boolean;
  formField: IFormField;
  controls: Omit<UseControllerProps, 'name'>;
  // register: UseFormRegister<any>;
}

export function OnBoardingFormField({
  isSubfield,
  formField,
  controls,
}: IProps) {
  const { name, label, childrenFields, params, required } = formField;

  const { field } = useController({
    name,
    control: controls.control,
    rules: {
      required,
    },
  });

  const formFieldComponent = FormInput(formField, controls);
  const newField = (
    <>
      {formFieldComponent}
      <Text>{label}</Text>
    </>
  );

  const details =
    childrenFields && childrenFields.length
      ? childrenFields.map((childrenField) => (
          <div key={childrenField.params.id}>
            {OnBoardingFormField({
              isSubfield: true,
              formField: childrenField,
              controls,
            })}
          </div>
        ))
      : [];

  return (
    <FieldBackground
      field={newField}
      details={field.value === params.stringValue ? details : []}
      variant={isSubfield ? 'subfield' : 'field'}
      fieldClassName={isSubfield ? classes.field__subField : classes.field}
    />
  );
}
