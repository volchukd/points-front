import { preparation } from './preparationGroup';
import { moving } from './movingGroup';
import { afterMoving } from './afterMovingGroup';

export const questGroups: {
  id: string,
  title: string,
  cards: {
    description: string,
    id: string,
    subquest?: {
        id: string,
        description: string,
        done: boolean
    }[]
  }[]
}[] = [preparation, moving, afterMoving];

export { subquests } from './subquests';
