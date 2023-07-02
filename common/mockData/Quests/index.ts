import { SubquestGroup } from '../../types';

import { afterMoving } from './afterMovingGroup';
import { moving } from './movingGroup';
import { preparation } from './preparationGroup';

export const quest: SubquestGroup[] = [preparation, moving, afterMoving];

export { tasks } from './tasks';
