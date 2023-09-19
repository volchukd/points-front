import type { IQuest } from './types';

export const quests: IQuest[] = [
  {
    id: '1',
    title: 'Переезд',
    subquestGroups: [
      {
        id: '1',
        title: 'Подготовка',
        subquests: new Set(['1', '2']),
      },
      {
        id: '2',
        title: 'Переезд',
        subquests: new Set(['3']),
      },
      {
        id: '3',
        title: 'После переезда',
        subquests: new Set(['4', '5']),
      },
    ],
  },
];
