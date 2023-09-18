import React from 'react';

import { subTaskStates } from '@/components/UI/atoms/SubtaskState/Assets';

export enum EInfoTypesEnum {
  TEXT = 'TEXT',
  INPUT = 'INPUT',
  TEXTAREA = 'TEXTAREA',
  PHOTOUPLOAD = 'PHOTOUPLOAD',
}

export interface IResponseInfo {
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

export interface ICountryCardInfo {
  rent: number;
  country: string;
  weather: string;
  food: number;
  img?: string;
}

export interface IOnboardingSteps {
  step: number;
}

export type TInputOnChangeEvent = React.ChangeEvent<HTMLInputElement>;

export type TSubTaskStates = keyof typeof subTaskStates;

export type TStatusIconStatus =
  | 'available'
  | 'notAvailable'
  | 'finished'
  | 'inProcess'
  | 'rejected'
  | 'inProcessWithSpecificDate';

export type Color =
  | 'inherit'
  | 'white'
  | 'black'
  | 'gray90'
  | 'gray70'
  | 'gray30'
  | 'gray20'
  | 'blue'
  | 'blue30'
  | 'darkBlue'
  | 'darkBlue60'
  | 'darkBlue40'
  | 'spaceBlue'
  | 'lightBlue'
  | 'red'
  | 'pink'
  | 'purple'
  | 'orange'
  | 'primaryGradient';
