import { useController, UseControllerProps } from 'react-hook-form';

import { IFormField, EFieldType } from '@/common/types/formTypes';
import { InputCheckbox } from '@/components/UI/atoms/InputCheckbox';
import { PlusMinus } from '@/components/UI/atoms/PlusMinus';
import { RadioButton } from '@/components/UI/atoms/RadioButton';
import { Textarea } from '@/components/UI/atoms/Textarea/Textarea';
import { InputText } from '@/components/UI/molecules/InputText';

export function FormInput(
  formField: IFormField,
  controls: Omit<UseControllerProps, 'name'>,
) {
  const { id, name, label, params, type, minLength, required } = formField;

  const { control } = controls;

  const { field } = useController({
    name,
    control,
    rules: {
      minLength: {
        value: minLength ?? 0,
        message: `Минимальная длинна ${minLength ?? 0}`,
      },
      required,
    },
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

    case EFieldType.checkbox:
      return (
        <InputCheckbox
          name={name}
          value={params.stringValue}
          checked={params.stringValue === field.value ?? false}
          onChange={field.onChange}
        />
      );

    case EFieldType.textarea:
      return (
        <Textarea
          name={name}
          multiline
          isTransparent
          required={required}
          value={(field.value ?? '') as string}
          onChange={field.onChange}
        />
      );

    default:
      return null;
  }
}
