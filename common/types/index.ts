import React from 'react';

export enum EInfoTypesEnum {
  TEXT = 'TEXT',
  INPUT = 'INPUT',
  TEXTAREA = 'TEXTAREA',
  PHOTOUPLOAD = 'PHOTOUPLOAD',
}

export interface IRresponseInfo {
  id: number;
  type: keyof typeof EInfoTypesEnum;
  value: Record<string, string>;
}

export interface ITask {
  id: string;
  description: string;
  done?: boolean;
}

export interface ISubquest {
  id: string;
  description: string;
  tasks?: ITask[];
  progress?: number;
  done?: boolean;
}

export interface ISubquestGroup {
  id: string;
  title: string;
  subquests: ISubquest[];
  done?: boolean;
}

export type TInputOnChangeEvent = React.ChangeEvent<HTMLInputElement>;
