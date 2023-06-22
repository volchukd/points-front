import React from 'react';

export enum InfoTypesEnum {
  TEXT = 'TEXT',
  INPUT = 'INPUT',
  TEXTAREA = 'TEXTAREA',
  PHOTOUPLOAD = 'PHOTOUPLOAD',
}

export interface IRresponseInfo {
  id: number;
  type: keyof typeof InfoTypesEnum;
  value: Record<string, string>;
}

export interface Task {
  id: string;
  description: string;
  done?: boolean;
}

export interface Subquest {
  id: string;
  description: string;
  tasks?: Task[];
  progress?: number;
  done?: boolean;
}

export interface SubquestGroup {
  id: string;
  title: string;
  subquests: Subquest[];
  done?: boolean;
}

export type TInputOnChangeEvent = React.ChangeEvent<HTMLInputElement>;
