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

export type TEFieldTypeKey = keyof typeof EFieldType;

interface IDefaultFormFieldParams {
  id: string;
  label: string;
  name: string;
  checked?: boolean;
  min?: number;
  max?: number;
  stringValue?: string;
  numberValue?: number;
}

export interface ICounterParams extends IDefaultFormFieldParams {
  min?: number;
  max?: number;
  value?: number;
}

export interface IInputParams extends IDefaultFormFieldParams {
  value?: string;
}

export interface IRadioParams extends IDefaultFormFieldParams {
  value?: boolean;
}

export interface ICheckboxParams {
  value?: string;
}

// TODO: добавить параметры конкретного варианта ответа?

export interface IFormField {
  id: string;
  label: string;
  name: string;
  type: EFieldType;
  params: IDefaultFormFieldParams;

  required?: boolean;
  minLength?: number;
  maxLength?: number;
  disabled?: boolean;
  notification?: string;
  childrenFields?: IFormField[];
}

export interface IFormQuestion {
  id: string;
  title: string;

  answers: IFormField[];
}
