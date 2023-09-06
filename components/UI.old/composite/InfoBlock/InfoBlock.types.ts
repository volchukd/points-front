export enum InfoTypesEnum {
  TEXT = 'TEXT',
  // INPUT = 'INPUT',
  TEXTAREA = 'TEXTAREA',
  // PHOTOUPLOAD = 'PHOTOUPLOAD',
  BUTTON = 'BUTTON',
}

export interface IRresponseInfo {
  id: number;
  type: keyof typeof InfoTypesEnum;
  value: Record<string, string | number | boolean>;
}
