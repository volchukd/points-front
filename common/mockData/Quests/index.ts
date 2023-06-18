import { SubquestGroup } from '../../types';

import { preparation } from './preparationGroup';
import { moving } from './movingGroup';
import { afterMoving } from './afterMovingGroup';

export const quest: SubquestGroup[] = [
  preparation,
  moving,
  afterMoving,
];

export { tasks } from './tasks';
