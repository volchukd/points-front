import React from 'react';

import { getFormField } from '@/common/hooks/getFormField';
import { IFormField } from '@/common/types/formTypes';

export function useGetFormField(formField: IFormField) {
  const newFormField = getFormField(formField);

  return (
    <div>
      {newFormField}
      {/* TODO: additional fields показываются в зависимости от параметра родителя */}
      {formField.childrenFields?.length &&
        formField.childrenFields.map((childrenField) => (
          <div key={childrenField.id}>
            {/* eslint-disable-next-line react-hooks/rules-of-hooks */}
            {useGetFormField(childrenField)}
          </div>
        ))}
    </div>
  );
}
