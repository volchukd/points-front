import { IFormField, EFieldType } from '@/common/types/formTypes';
import { FieldBackground } from '@/components/UI/atoms/FieldBackground';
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

export function getFormField(formField: IFormField) {
  switch (formField.type) {
    case EFieldType.inputText:
      return (
        <FieldBackground
          field={
            <InputText
              id={formField.id}
              type="text"
              label={formField.label}
              errorMessage=""
              hasError={false}
              disabled={false}
            />
          }
        />
      );

    case EFieldType.radio:
      return (
        <FieldBackground
          field={
            <RadioButton
              name={formField.name}
              value={formField.params.stringValue ?? ''}
              checked={formField.params.checked ?? false}
              onChange={() => console.log('')}
            />
          }
        />
      );

    case EFieldType.counter:
      return (
        <FieldBackground
          field={
            <PlusMinus
              name={formField.name}
              value={formField.params.numberValue ?? 0}
              onChange={() => console.log('')}
            />
          }
        />
      );

    default:
      return null;
  }
}
