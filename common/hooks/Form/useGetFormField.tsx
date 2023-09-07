import React, { Fragment } from 'react';

import { useController, UseControllerProps } from 'react-hook-form';

import { FormInput } from '@/common/hooks/FormInput';
import { IFormField } from '@/common/types/formTypes';
import { FieldBackground } from '@/components/UI/atoms/FieldBackground';
import { Text } from '@/components/UI/atoms/Text';

export function useGetFormField(
  isSubfield: boolean,
  formField: IFormField,
  controls: Omit<UseControllerProps, 'name'>,
) {
  const { field } = useController({
    name: formField.name,
    control: controls.control,
  });
  const formFieldComponent = FormInput(formField, controls);
  const newField = (
    <>
      {formFieldComponent}
      <Text>{formField.label}</Text>
    </>
  );

  const details =
    formField.childrenFields && formField.childrenFields.length
      ? formField.childrenFields.map((childrenField) => (
          <Fragment key={childrenField.params.id}>
            {/* eslint-disable-next-line react-hooks/rules-of-hooks */}
            {useGetFormField(true, childrenField, controls)}
          </Fragment>
        ))
      : [];

  return (
    <FieldBackground
      field={newField}
      details={field.value === formField.params.stringValue ? details : []}
      variant={isSubfield ? 'subfield' : 'field'}
    />
  );
}
