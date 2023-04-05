import { QuestGroup } from '../../QuestPage/types';

import { preparation } from './preparationGroup';
import { moving } from './movingGroup';
import { afterMoving } from './afterMovingGroup';

export const questGroups: QuestGroup[] = [
  preparation,
  moving,
  afterMoving,
];

export { subquests } from './subquests';
