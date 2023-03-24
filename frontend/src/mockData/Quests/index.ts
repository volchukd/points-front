import { preparation } from './preparation';
import { moving } from './moving';
import { afterMoving } from './afterMoving';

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

export { subquest } from './subquests';
