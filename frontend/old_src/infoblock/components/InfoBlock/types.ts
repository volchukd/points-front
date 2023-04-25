export enum InfoTypesEnum {
  TEXT = 'TEXT',
  INPUT = 'INPUT',
  TEXTAREA = 'TEXTAREA',
  PHOTOUPLOAD = 'PHOTOUPLOAD'
}

export interface IRresponseInfo {
  id: number,
  type: keyof typeof InfoTypesEnum,
  value: Record<string, string>
}