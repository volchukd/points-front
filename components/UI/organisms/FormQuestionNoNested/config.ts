import { EFieldType, IFormQuestion } from '@/common/types/formTypesNoNested';

export const formQuestionObj: IFormQuestion = {
  id: 'exampleForm',
  title: 'C кем вы переезжаете?',

  answers: [
    {
      id: 'parent1',
      parentId: null,
      childrenIds: ['children1'],
      label: 'alone',
      name: 'alone',
      type: EFieldType.radio,

      params: {
        id: '23',
        stringValue: 'selected',
        label: 'label',
        name: 'name',
        checked: false,
      },
    },
    {
      id: 'children1',
      parentId: 'parent1',
      childrenIds: [],
      label: 'family',
      name: 'family',
      type: EFieldType.counter,
      params: {
        id: '4894',
        label: 'label',
        name: 'name',
        numberValue: 0,
        min: 0,
        max: 200,
      },
    },
    {
      id: 'parent2',
      parentId: null,
      childrenIds: [],
      label: 'alone',
      name: 'alone',
      type: EFieldType.radio,

      params: {
        id: '23',
        stringValue: 'selected1',
        label: 'label',
        name: 'name',
        checked: false,
      },
    },
    {
      id: '2',
      parentId: null,
      childrenIds: [],
      label: 'family',
      name: 'family',
      type: EFieldType.inputText,
      params: {
        id: 'id324342',
        label: 'label',
        name: 'name',
        stringValue: 'someText',
      },
    },
  ],
};
