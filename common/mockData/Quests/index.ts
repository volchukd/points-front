import { ISubquestGroup } from '../../types';

import { afterMoving } from './afterMovingGroup';
import { moving } from './movingGroup';
import { preparation } from './preparationGroup';

export const quest: ISubquestGroup[] = [preparation, moving, afterMoving];

export { tasks } from './tasks';
