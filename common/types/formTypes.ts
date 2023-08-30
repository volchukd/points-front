export enum EInputTypes {
  inputText = 'inputText',
  inputPhone = 'inputPhone',
  inputDate = 'inputDate',
  inputPassword = 'inputPassword',
}

export enum EFieldType {
  inputText = EInputTypes.inputText,
  inputPhone = EInputTypes.inputPhone,
  inputDate = EInputTypes.inputDate,
  inputPassword = EInputTypes.inputPassword,
  radio = 'radio',
  checkbox = 'checkbox',
  counter = 'counter',
  textarea = 'textarea',
}

export interface IFormField {
  label: string;
  name: string;
  type: EFieldType;

  required?: boolean;
  disabled?: boolean;
  notification?: string;
  childrenFields?: IFormField[],
}

export interface IFormQuestion {
  id: string;
  title: string;

  answers: IFormField[];
}

interface DefaultFormFieldParams {
  id: string;
  label: string;
  name: string;
}

export interface ICounterParams extends DefaultFormFieldParams {
  min?: number;
  max?: number;
  value?: number;
}

export interface IInputParams extends DefaultFormFieldParams {
  value?: string;
}

export interface IRadioParams extends DefaultFormFieldParams {
  value?: boolean;
}

export interface ICheckboxParams {
  value?: string;
}
