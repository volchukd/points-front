import { ActualState } from './ActualState';
import { FinishedState } from './FinishedState';
import { UnavailableState } from './UnavailableState';

export const states = {
  actual: ActualState,
  unavailable: UnavailableState,
  finished: FinishedState,
};
