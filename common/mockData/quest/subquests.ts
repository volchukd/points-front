import type { ISubquest } from './types';

export const subquests: ISubquest[] = [
  {
    id: '1',
    title: 'Подготовка документов к переезду',
    tasks: new Set(['1', '2', '3', '4', '5']),
  },
  {
    id: '2',
    title: 'Подготовка питомца к переезду',
    tasks: new Set(),
  },
  {
    id: '3',
    title: 'Подготовка окончена, пора переезжать 😀',
    tasks: new Set(),
  },
  {
    id: '4',
    title: 'Самое важное после переезда',
    tasks: new Set(),
  },
  {
    id: '5',
    title: 'Самое важное после переезда',
    tasks: new Set(),
  },
];
