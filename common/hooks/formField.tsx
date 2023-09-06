import { useController, UseControllerProps } from 'react-hook-form';

import { IFormFieldNested, EFieldType } from '@/common/types/formTypes';
import { PlusMinus } from '@/components/UI/atoms/PlusMinus';
import { RadioButton } from '@/components/UI/atoms/RadioButton';
// import { InputPassword } from '@/components/UI/molecules/InputPassword';
import { InputText } from '@/components/UI/molecules/InputText';
// import { Radio } from '@/components/UI.old/core/Radio';

// const formFields = {
//   inputText: InputText,
//   inputPassword: InputPassword,
//   inputDate: InputText,
//   inputPhone: InputText,
//   radio: Radio,
//   checkbox: InputText,
//   counter: InputText,
//   textarea: InputText,
// };

export function FormField(
  formField: IFormFieldNested,
  controls: Omit<UseControllerProps, 'name'>,
) {
  const { id, name, label, params, type } = formField;

  const { control } = controls;

  const { field } = useController({
    name,
    control,
  });

  switch (type) {
    case EFieldType.inputText:
      return (
        <InputText
          id={id}
          type="text"
          label={label}
          errorMessage=""
          hasError={false}
          disabled={false}
          onChange={field.onChange}
        />
      );

    case EFieldType.radio:
      return (
        <RadioButton
          name={name}
          value={params.stringValue ?? 'selected'}
          checked={params.stringValue === field.value ?? false}
          onChange={field.onChange}
        />
      );

    case EFieldType.counter:
      return (
        <PlusMinus
          name={name}
          value={(field.value ?? 0) as number}
          onChange={field.onChange}
          min={params.min}
        />
      );

    default:
      return null;
  }
}
