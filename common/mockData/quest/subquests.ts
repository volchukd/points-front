import type { ISubquestGroup } from './types';

export const subquests: ISubquestGroup[] = [
  {
    id: '1',
    title: 'Подготовка документов к переезду',
    subquests: new Set(['1', '2', '3', '4', '5']),
  },
  {
    id: '2',
    title: 'Подготовка питомца к переезду',
    subquests: new Set(),
  },
  {
    id: '3',
    title: 'Подготовка окончена, пора переезжать 😀',
    subquests: new Set(),
  },
  {
    id: '4',
    title: 'Самое важное после переезда',
    subquests: new Set(),
  },
  {
    id: '5',
    title: 'Самое важное после переезда',
    subquests: new Set(),
  },
];
