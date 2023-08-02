import { ActualState } from './ActualState';
import { FinishedState } from './FinishedState';
import { UnavailableState } from './UnavailableState';

export const subTaskStates = {
  actual: ActualState,
  unavailable: UnavailableState,
  finished: FinishedState,
};
